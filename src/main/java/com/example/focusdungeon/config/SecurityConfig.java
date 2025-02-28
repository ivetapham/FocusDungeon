package com.example.focusdungeon.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/", "/index.html", "/styles.css", "/script.js",
                                "/js/**", "/images/**", "/sounds/**","/css/**", "/setTime.html","/css/base/**","/css/components/**","/css/pages/**").permitAll() // Allow main page and static files
                        .requestMatchers("/api/auth/**").permitAll() // Allow authentication endpoints
                        .anyRequest().authenticated() // Other URLs require authentication
                )
                .cors(cors -> cors.disable()) // Disable CORS (consider enabling it with a proper configuration)
                .csrf(csrf -> csrf.disable()) // Disable CSRF protection (for API-based apps)
                .formLogin(form -> form.disable()); // Disable default login form

        return http.build();
    }
}