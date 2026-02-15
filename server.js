var express = require("express");
var mongo = require("mongodb").MongoClient;
var validUrl = require("valid-url");
var shortId = require("shortid");

var port = process.env.PORT || 8080;
var dbUrl = process.env.MONGODB_URI || process.env.MONGOLAB_URI;

if (!dbUrl) {
  console.error("Error: MONGODB_URI environment variable is required");
  console.error("Please set MONGODB_URI in your .env file or environment");
  process.exit(1);
}

var app = express();

app.use("/", express.static("public"));

app.get("/new/:url(*)", function (req, res) {
  var url = req.params.url;

  if (validUrl.isUri(url)) {
    mongo.connect(dbUrl, function (err, db) {
      if (err) {
        res.status(500).json({ error: "Database connection error" });
        return console.log(err);
      }

      var urlList = db.collection("urlList");
      var short = shortId.generate();

      urlList.insert([{ url: url, short: short }], function () {
        var data = {
          original_url: url,
          short_url: "http://" + req.headers["host"] + "/" + short,
        };
        db.close();
        res.json(data);
      });
    });
  } else {
    res.status(400).json({
      error: "Invalid URL format. Please provide a valid URL.",
    });
  }
});

app.get("/:id", function (req, res) {
  var id = req.params.id;

  mongo.connect(dbUrl, function (err, db) {
    if (err) {
      res.status(500).json({ error: "Database connection error" });
      return console.log(err);
    }

    var urlList = db.collection("urlList");

    urlList.find({ short: id }).toArray(function (err, docs) {
      if (err) {
        db.close();
        res.status(500).json({ error: "Database query error" });
        return console.log("read", err);
      }

      if (docs.length > 0) {
        db.close();
        res.redirect(docs[0].url);
      } else {
        db.close();
        res.status(404).json({ error: "Short URL not found" });
      }
    });
  });
});

app.listen(port, function () {
  console.log("URL Shortener server running on port " + port);
});
