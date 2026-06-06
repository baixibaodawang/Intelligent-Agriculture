package com.agri.application.course;

import com.agri.config.CacheConfig;
import com.agri.domain.repository.CourseRepository;
import com.agri.entity.Course;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseUseCase {
    private final CourseRepository courseRepository;

    public CourseUseCase(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Cacheable(value = CacheConfig.COURSE_LIST)
    public List<Course> list() {
        return courseRepository.list();
    }

    @CacheEvict(value = {CacheConfig.COURSE_LIST, CacheConfig.DASHBOARD_OVERVIEW}, allEntries = true)
    public void create(Course course) {
        courseRepository.insert(course);
    }

    @CacheEvict(value = {CacheConfig.COURSE_LIST, CacheConfig.DASHBOARD_OVERVIEW}, allEntries = true)
    public void update(Course course) {
        courseRepository.update(course);
    }

    @CacheEvict(value = {CacheConfig.COURSE_LIST, CacheConfig.DASHBOARD_OVERVIEW}, allEntries = true)
    public void delete(Long id) {
        courseRepository.delete(id);
    }
}
