const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Emission factors
const emissionFactors = {
  electricity: 0.82,
  transport: 0.21,
  food: 2.5,
  internet: 0.06
};

app.post("/calculate", (req, res) => {
  const { electricity, transport, food, internet } = req.body;

  const carbon =
    electricity * emissionFactors.electricity +
    transport * emissionFactors.transport +
    food * emissionFactors.food +
    internet * emissionFactors.internet;

  res.json({
    carbonFootprint: carbon.toFixed(2)
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});