package com.agri.interfaces.web;

import com.agri.application.course.CourseUseCase;
import com.agri.common.Result;
import com.agri.entity.Course;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseUseCase courseUseCase;

    public CourseController(CourseUseCase courseUseCase) {
        this.courseUseCase = courseUseCase;
    }

    @GetMapping
    public Result<List<Course>> list() {
        return Result.success(courseUseCase.list());
    }

    @PostMapping
    public Result<String> create(@RequestBody Course course) {
        courseUseCase.create(course);
        return Result.success("创建成功");
    }

    @PutMapping("/{id}")
    public Result<String> update(@PathVariable Long id, @RequestBody Course course) {
        course.setId(id);
        courseUseCase.update(course);
        return Result.success("更新成功");
    }

    @DeleteMapping("/{id}")
    public Result<String> delete(@PathVariable Long id) {
        courseUseCase.delete(id);
        return Result.success("删除成功");
    }
}
