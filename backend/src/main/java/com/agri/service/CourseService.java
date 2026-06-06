package com.agri.service;

import com.agri.application.course.CourseUseCase;
import com.agri.entity.Course;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {
    private final CourseUseCase courseUseCase;

    public CourseService(CourseUseCase courseUseCase) {
        this.courseUseCase = courseUseCase;
    }

    public List<Course> list() {
        return courseUseCase.list();
    }

    public void create(Course course) {
        courseUseCase.create(course);
    }

    public void update(Course course) {
        courseUseCase.update(course);
    }

    public void delete(Long id) {
        courseUseCase.delete(id);
    }
}
