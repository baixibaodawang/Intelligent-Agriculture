package com.agri.application.auth;

import com.agri.domain.repository.UserRepository;
import com.agri.dto.LoginRequest;
import com.agri.dto.LoginResponse;
import com.agri.entity.User;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class AuthUseCase {
    private final UserRepository userRepository;

    public AuthUseCase(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername());
        if (user == null || !user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("账号或密码错误");
        }

        LoginResponse response = new LoginResponse();
        response.setId(user.getId());
        response.setUsername(user.getUsername());
        response.setRealName(user.getRealName());
        response.setRole(user.getRole());
        response.setToken(UUID.randomUUID().toString());
        return response;
    }
}
