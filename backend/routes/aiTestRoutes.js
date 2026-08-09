// const express = require("express");
// const OpenAI = require("openai");

// const router = express.Router();

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// router.get("/test", async (req, res) => {
//   try {
//     const response = await client.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "user",
//           content: "Say hello to my AI Placement Coach project.",
//         },
//       ],
//     });

//     res.json({
//       success: true,
//       message: response.choices[0].message.content,
//     });

//   } catch (error) {
//     console.log(error);

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// });


// export default router;