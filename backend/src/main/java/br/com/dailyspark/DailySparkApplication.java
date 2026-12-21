package br.com.dailyspark;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

import java.io.File;

@SpringBootApplication
@EnableScheduling
public class DailySparkApplication {
    public static void main(String[] args) {
        String dbPath = System.getenv().getOrDefault("DB_PATH", "./data/dailyspark.db");
        File parent = new File(dbPath).getParentFile();
        if (parent != null && !parent.exists()) {
            parent.mkdirs();
        }
        SpringApplication.run(DailySparkApplication.class, args);
    }
}
