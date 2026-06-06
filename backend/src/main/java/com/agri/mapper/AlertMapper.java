package com.agri.mapper;

import com.agri.entity.AlertEvent;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

import java.util.List;

@Mapper
public interface AlertMapper {
    @Select("select a.id, a.site_id, a.device_id, s.site_name, d.device_name, a.alert_type, a.level, a.title, a.content, a.resolved, a.created_at, a.resolved_at from alert_event a left join farm_site s on a.site_id = s.id left join iot_device d on a.device_id = d.id order by a.created_at desc limit 20")
    List<AlertEvent> recent();

    @Select("select count(*) from alert_event where resolved = 0")
    int countUnresolved();

    @Insert("insert into alert_event(site_id, device_id, alert_type, level, title, content, resolved, created_at) values(#{siteId}, #{deviceId}, #{alertType}, #{level}, #{title}, #{content}, 0, now())")
    int insert(AlertEvent alertEvent);

    @Update("update alert_event set resolved = 1, resolved_at = now() where id = #{id}")
    int resolve(Long id);
}

