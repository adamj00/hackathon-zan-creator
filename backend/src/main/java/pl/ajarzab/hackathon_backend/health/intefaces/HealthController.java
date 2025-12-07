package pl.ajarzab.hackathon_backend.health.intefaces;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping("/api/health")
    public String health() {

        return "Up and ready!";
    }
}
