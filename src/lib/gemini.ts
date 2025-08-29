import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function generateRoastingHeadline(headline: string, content: string) {
  try {
    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY environment variable is not configured");
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const prompt = `Roasting headline berita polisi ini menggunakan bahasa Indonesia slang yang lucu dan sarkastik. Pastikan roasting ini mendukung rakyat dan mengkritik polisi dengan humor.

Headline: "${headline}"
Konten: "${content}"

Buat roasting yang:
1. Menggunakan bahasa Indonesia slang yang familiar
2. Lucu dan sarkastik
3. Mendukung rakyat
4. Mengkritik polisi dengan humor
5. Maksimal 2-3 kalimat
6. Gunakan emoji yang sesuai
7. Pastikan selalu respect kepada korban dan pihak yang terkena dampak dari kasus ini

Contoh tone: "Wah polisi lagi-lagi nih, kayaknya udah jadi hobi ya bikin masalah 😅 Padahal tugasnya kan ngayomi rakyat, bukan bikin rakyat tambah stress 🚔"`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error generating roasting headline:", error);
    throw new Error("Gagal generate roasting headline");
  }
}
