package com.agri.mapper;

import com.agri.entity.EnvironmentData;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface EnvironmentDataMapper {
    @Select("select id, site_id, device_id, air_temperature, air_humidity, soil_humidity, light_intensity, co2, ph, created_at from environment_data order by created_at desc limit 1")
    EnvironmentData latest();

    @Select("select id, site_id, device_id, air_temperature, air_humidity, soil_humidity, light_intensity, co2, ph, created_at from (select id, site_id, device_id, air_temperature, air_humidity, soil_humidity, light_intensity, co2, ph, created_at from environment_data order by created_at desc limit 7) latest order by created_at asc")
    List<EnvironmentData> history();

    @Insert("insert into environment_data(site_id, device_id, air_temperature, air_humidity, soil_humidity, light_intensity, co2, ph, created_at) values(#{siteId}, #{deviceId}, #{airTemperature}, #{airHumidity}, #{soilHumidity}, #{lightIntensity}, #{co2}, #{ph}, now())")
    int insert(EnvironmentData data);
}
