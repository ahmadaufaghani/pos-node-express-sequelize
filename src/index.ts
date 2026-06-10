// import "dotenv/config";
// import sequelize from "./db/sequelize";
// import User from "./models/User";


// async function main() {
    
//     const user = await sequelize.transaction(async (t) => {
//         const createdUser = await User.create(
//             {
//                 name: "John Doe",
//                 email: "johndoe@gmail.com",
//                 password: "password123"
//             },
//             {
//                 transaction: t
//             },
//         );
//     })

//     const allUsers = await User.findAll();

//     console.log(
//         "All users:",
//         JSON.stringify(
//             allUsers.map((u) => u.toJSON()),
//             null,
//             2
//         )
//     )
// }

// main()
// .catch(err => {
//     console.error(err);
// })
// .finally(async () => {
//     await sequelize.close();
// })


import "source-map-support/register";
import "dotenv/config";
import app from "./server";
import config from "./config";

const port  = parseInt(config.port);

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
})

