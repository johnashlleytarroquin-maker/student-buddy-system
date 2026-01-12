require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./models');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/pairing', require('./routes/pairing'));
app.use('/api/sessions', require('./routes/sessions'));
app.use('/api/admin', require('./routes/admin'));

db.sequelize.sync({ force: false }).then(() => {
  app.listen(process.env.PORT || 3000, () => 
    console.log('🚀 Server running on port 3000')
  );
});
