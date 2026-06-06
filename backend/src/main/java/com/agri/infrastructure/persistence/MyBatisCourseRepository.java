package com.agri.infrastructure.persistence;

import com.agri.domain.repository.CourseRepository;
import com.agri.entity.Course;
import com.agri.mapper.CourseMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MyBatisCourseRepository implements CourseRepository {
    private final CourseMapper courseMapper;

    public MyBatisCourseRepository(CourseMapper courseMapper) {
        this.courseMapper = courseMapper;
    }

    public List<Course> list() {
        return courseMapper.list();
    }

    public int countAll() {
        return courseMapper.countAll();
    }

    public int insert(Course course) {
        return courseMapper.insert(course);
    }

    public int update(Course course) {
        return courseMapper.update(course);
    }

    public int delete(Long id) {
        return courseMapper.delete(id);
    }
}
