package com.agri.service;

import com.agri.application.auth.AuthUseCase;
import com.agri.dto.LoginRequest;
import com.agri.dto.LoginResponse;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final AuthUseCase authUseCase;

    public AuthService(AuthUseCase authUseCase) {
        this.authUseCase = authUseCase;
    }

    public LoginResponse login(LoginRequest request) {
        return authUseCase.login(request);
    }
}
