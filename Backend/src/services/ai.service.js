const {GoogleGenAI} = require('@google/genai')
const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY ,
});
async function genrateResponse(chathistory){
    const response = await ai.models.generateContent({
        model:"gemini-2.0-flash",
        contents: chathistory,
    })
    return response.text;
}
module.exports = genrateResponse;