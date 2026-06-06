package com.agri.application.ai;

import com.agri.domain.repository.QaRecordRepository;
import com.agri.dto.AiChatResponse;
import com.agri.dto.AiRecognizeResponse;
import com.agri.entity.QaRecord;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class AiUseCase {
    private static final int MAX_QUESTION_LENGTH = 1000;

    private final QaRecordRepository qaRecordRepository;

    public AiUseCase(QaRecordRepository qaRecordRepository) {
        this.qaRecordRepository = qaRecordRepository;
    }

    public AiRecognizeResponse recognize(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("请上传需要识别的作物图片");
        }
        // AI图像识别接口占位：后续可在这里调用视觉模型适配器。
        return new AiRecognizeResponse("番茄", "疑似早疫病", "86%", "建议保持通风、降低叶面湿度，并结合绿色防控方案处理。");
    }

    public AiChatResponse chat(String question) {
        String normalizedQuestion = normalizeQuestion(question);
        // AI大模型接口占位：后续可替换为 DeepSeek/RAG 应用端口。
        String answer = "【模拟回答】" + normalizedQuestion + "：建议结合当地作物、土壤墒情、温湿度和病虫害情况综合判断。";
        QaRecord record = new QaRecord();
        record.setQuestion(normalizedQuestion);
        record.setAnswer(answer);
        qaRecordRepository.insert(record);
        return new AiChatResponse(answer);
    }

    private String normalizeQuestion(String question) {
        if (question == null) {
            throw new IllegalArgumentException("请输入农业问题");
        }
        String normalizedQuestion = question.trim();
        if (normalizedQuestion.length() == 0) {
            throw new IllegalArgumentException("请输入农业问题");
        }
        if (normalizedQuestion.length() > MAX_QUESTION_LENGTH) {
            throw new IllegalArgumentException("农业问题不能超过1000个字符");
        }
        return normalizedQuestion;
    }
}
