import dotenv from 'dotenv';
dotenv.config();

import { app } from './app.js';
import {sequelize} from './persistence/database/database.js';



const PORT = process.env.PORT || 3001;


async function main(){
    await sequelize.sync({ force: false });
    console.log('Database synchronized');


    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });

}

main();