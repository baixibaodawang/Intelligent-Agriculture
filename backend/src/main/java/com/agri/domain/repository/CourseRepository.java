package com.agri.domain.repository;

import com.agri.entity.Course;

import java.util.List;

public interface CourseRepository {
    List<Course> list();

    int countAll();

    int insert(Course course);

    int update(Course course);

    int delete(Long id);
}
