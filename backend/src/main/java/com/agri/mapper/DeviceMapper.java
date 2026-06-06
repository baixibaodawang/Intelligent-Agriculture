package com.agri.mapper;

import com.agri.entity.Device;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Options;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

import java.util.List;

@Mapper
public interface DeviceMapper {
    @Select("select d.id, d.site_id, s.site_name, d.device_code, d.device_name, d.device_type, d.area_name, d.status, d.battery_level, d.last_seen_at, d.created_at from iot_device d left join farm_site s on d.site_id = s.id order by d.id desc")
    List<Device> list();

    @Select("select d.id, d.site_id, s.site_name, d.device_code, d.device_name, d.device_type, d.area_name, d.status, d.battery_level, d.last_seen_at, d.created_at from iot_device d left join farm_site s on d.site_id = s.id where d.id = #{id}")
    Device findById(Long id);

    @Select("select count(*) from iot_device")
    int countAll();

    @Select("select count(*) from iot_device where status = 'ONLINE'")
    int countOnline();

    @Select("select count(*) from farm_site")
    int countSites();

    @Update("update iot_device set status = #{status}, last_seen_at = now() where id = #{id}")
    int updateStatus(@Param("id") Long id, @Param("status") String status);

    @Insert("insert into iot_device(site_id, device_code, device_name, device_type, area_name, status, battery_level, last_seen_at, created_at) values(#{siteId}, #{deviceCode}, #{deviceName}, #{deviceType}, #{areaName}, #{status}, #{batteryLevel}, now(), now())")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    int insert(Device device);

    @Delete("delete from alert_event where device_id = #{id}")
    int deleteAlertsByDeviceId(Long id);

    @Delete("delete from environment_data where device_id = #{id}")
    int deleteEnvironmentDataByDeviceId(Long id);

    @Delete("delete from iot_device where id = #{id}")
    int delete(Long id);
}
