package com.agri.mapper;

import com.agri.entity.Course;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

import java.util.List;

@Mapper
public interface CourseMapper {
    @Select("select id, category, title, description, duration, level, video_url from course order by id desc")
    List<Course> list();

    @Select("select count(*) from course")
    int countAll();

    @Insert("insert into course(category, title, description, duration, level, video_url) values(#{category}, #{title}, #{description}, #{duration}, #{level}, #{videoUrl})")
    int insert(Course course);

    @Update("update course set category=#{category}, title=#{title}, description=#{description}, duration=#{duration}, level=#{level}, video_url=#{videoUrl} where id=#{id}")
    int update(Course course);

    @Delete("delete from course where id=#{id}")
    int delete(Long id);
}
