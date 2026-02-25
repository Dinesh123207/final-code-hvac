// 
const express = require("express");
const router = express.Router();
const fs = require("fs");
const { generateRandomLogs, predictMLScore } = require("../utils");

router.post("/addLog", async (req, res) => {
  const { logData } = req.body;
  const ml_risk_score = predictMLScore(logData);

  fs.appendFile(
    `./${process.env.LOCAL_LOG_FOLDER}/${logData.campLocation}.txt`,
    `${logData.campLocation},${logData.timestamp},${logData.source},${logData.destination},${logData.user},${logData.device},${logData.eventType},${logData.eventDescription},${logData.eventSeverity},${ml_risk_score}\n`,
    function (err) {
      if (err) throw err;
    }
  );

  fs.appendFile(
    `./${process.env.LOCAL_LOG_FOLDER}/All.txt`,
    `${logData.campLocation},${logData.timestamp},${logData.source},${logData.destination},${logData.user},${logData.device},${logData.eventType},${logData.eventDescription},${logData.eventSeverity},${ml_risk_score}\n`,
    function (err) {
      if (err) throw err;
    }
  );

  res.json({ message: "Success" });
});

router.post("/addLogs", (req, res) => {
  const { numberoflogs, campLocation } = req.body;
  let content = "";
  const logs = generateRandomLogs(numberoflogs, campLocation);

  logs.forEach(
    (logData) =>
      (content += `${campLocation},${logData.timestamp},${logData.source},${logData.destination},${logData.user},${logData.device},${logData.eventType},${logData.eventDescription},${logData.eventSeverity},${logData.mlRiskScore}\n`)
  );

  fs.appendFile(
    `./${process.env.LOCAL_LOG_FOLDER}/${campLocation}.txt`,
    content,
    function (err) {
      if (err) throw err;
    }
  );

  fs.appendFile(
    `./${process.env.LOCAL_LOG_FOLDER}/All.txt`,
    content,
    function (err) {
      if (err) throw err;
    }
  );

  res.json({ message: "Success" });
});

module.exports = router;