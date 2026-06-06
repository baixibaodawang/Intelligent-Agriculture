package com.agri.domain.repository;

import com.agri.entity.User;

public interface UserRepository {
    User findByUsername(String username);
}
