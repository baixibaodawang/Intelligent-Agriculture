package com.agri.mapper;

import com.agri.entity.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface UserMapper {
    @Select("select id, username, password, real_name, role from sys_user where username = #{username} limit 1")
    User findByUsername(String username);
}

