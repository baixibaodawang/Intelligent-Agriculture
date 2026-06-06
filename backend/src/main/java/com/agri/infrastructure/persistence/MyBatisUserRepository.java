package com.agri.infrastructure.persistence;

import com.agri.domain.repository.UserRepository;
import com.agri.entity.User;
import com.agri.mapper.UserMapper;
import org.springframework.stereotype.Repository;

@Repository
public class MyBatisUserRepository implements UserRepository {
    private final UserMapper userMapper;

    public MyBatisUserRepository(UserMapper userMapper) {
        this.userMapper = userMapper;
    }

    public User findByUsername(String username) {
        return userMapper.findByUsername(username);
    }
}
