package com.agri.mqtt;

import com.agri.application.monitor.MonitorUseCase;
import com.agri.entity.EnvironmentData;
import com.agri.realtime.SseEmitterRegistry;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;

@Component
public class MqttSubscriber {
    @Value("${mqtt.enabled:false}")
    private boolean enabled;

    @Value("${mqtt.broker:tcp://127.0.0.1:1883}")
    private String broker;

    @Value("${mqtt.client-id:agri-ai-platform-server}")
    private String clientId;

    @Value("${mqtt.username:}")
    private String username;

    @Value("${mqtt.password:}")
    private String password;

    @Value("${mqtt.topic:sensor/agriculture}")
    private String topic;

    private final MonitorUseCase monitorUseCase;
    private final SseEmitterRegistry emitterRegistry;
    private final ObjectMapper objectMapper;
    private MqttClient client;

    public MqttSubscriber(MonitorUseCase monitorUseCase, SseEmitterRegistry emitterRegistry, ObjectMapper objectMapper) {
        this.monitorUseCase = monitorUseCase;
        this.emitterRegistry = emitterRegistry;
        this.objectMapper = objectMapper;
    }

    @PostConstruct
    public void start() throws Exception {
        if (!enabled) {
            return;
        }

        client = new MqttClient(broker, clientId);
        MqttConnectOptions options = new MqttConnectOptions();
        options.setAutomaticReconnect(true);
        options.setCleanSession(true);
        if (username != null && username.length() > 0) {
            options.setUserName(username);
            options.setPassword(password == null ? new char[0] : password.toCharArray());
        }

        client.connect(options);
        client.subscribe(topic, (receivedTopic, message) -> {
            // 设备上报 JSON 示例：
            // {"airTemperature":26.4,"airHumidity":68,"soilHumidity":42,"lightIntensity":18600}
            EnvironmentData data = objectMapper.readValue(message.getPayload(), EnvironmentData.class);
            monitorUseCase.save(data);
            emitterRegistry.broadcast(data);
        });
    }

    @PreDestroy
    public void stop() throws Exception {
        if (client != null && client.isConnected()) {
            client.disconnect();
            client.close();
        }
    }
}
