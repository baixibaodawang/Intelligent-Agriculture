package com.agri.mapper;

import com.agri.entity.QaRecord;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface QaRecordMapper {
    @Select("select id, question, answer, created_at from qa_record order by created_at desc limit 20")
    List<QaRecord> recent();

    @Insert("insert into qa_record(question, answer, created_at) values(#{question}, #{answer}, now())")
    int insert(QaRecord record);
}

