import request from './request'
import { shouldUseMockFallback } from './fallback'

export async function recognizeCropImage(file) {
  const formData = new FormData()
  formData.append('file', file)
  try {
    // AI病虫害识别API占位：后端后续可转发百度智能云、阿里云或自建模型接口。
    return await request.post('/ai/recognize', formData, { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return {
      crop: '番茄',
      disease: '疑似早疫病',
      confidence: '86%',
      suggestion: '建议移除重病叶片，保持通风，必要时使用绿色防控药剂。',
    }
  }
}

export async function askAgricultureModel(question) {
  try {
    // 农业大模型问答API占位：后续可接 DeepSeek、通义千问、农业知识库 RAG。
    return await request.post('/ai/chat', { question }, { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return {
      answer: `【模拟回复】关于“${question}”：建议结合当地作物品种、土壤水分和病虫害情况综合判断，后续可接入农业大模型给出更精准方案。`,
    }
  }
}
