const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

app.post('/crm-card/fetch-company-link', async (req, res) => {
  const dealId = req.body.objectId;

  const companyName = "Skai Test";
  const companyId = "26136273334";
  const portalId = "22669654";

  const companyUrl = `https://app.hubspot.com/contacts/${portalId}/company/${companyId}`;

  return res.json({
    results: [
      {
        objectId: dealId,
        properties: {
          company_link: {
            label: companyName,
            link: companyUrl
          }
        }
      }
    ]
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
