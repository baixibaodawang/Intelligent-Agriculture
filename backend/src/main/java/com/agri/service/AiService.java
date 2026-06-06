package com.agri.service;

import com.agri.application.ai.AiUseCase;
import com.agri.dto.AiChatResponse;
import com.agri.dto.AiRecognizeResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class AiService {
    private final AiUseCase aiUseCase;

    public AiService(AiUseCase aiUseCase) {
        this.aiUseCase = aiUseCase;
    }

    public AiRecognizeResponse recognize(MultipartFile file) {
        return aiUseCase.recognize(file);
    }

    public AiChatResponse chat(String question) {
        return aiUseCase.chat(question);
    }
}
