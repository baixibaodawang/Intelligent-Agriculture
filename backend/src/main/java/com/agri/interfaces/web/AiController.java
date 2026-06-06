package com.agri.interfaces.web;

import com.agri.application.ai.AiUseCase;
import com.agri.common.Result;
import com.agri.dto.AiChatResponse;
import com.agri.dto.AiQuestionRequest;
import com.agri.dto.AiRecognizeResponse;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/ai")
public class AiController {
    private final AiUseCase aiUseCase;

    public AiController(AiUseCase aiUseCase) {
        this.aiUseCase = aiUseCase;
    }

    @PostMapping("/recognize")
    public Result<AiRecognizeResponse> recognize(@RequestParam("file") MultipartFile file) {
        return Result.success(aiUseCase.recognize(file));
    }

    @PostMapping("/chat")
    public Result<AiChatResponse> chat(@RequestBody AiQuestionRequest request) {
        return Result.success(aiUseCase.chat(request.getQuestion()));
    }
}
