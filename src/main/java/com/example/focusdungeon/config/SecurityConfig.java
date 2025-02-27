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
                        .requestMatchers("/", "/index.html", "/styles.css", "/script.js", "/images/**", "/sounds/**","/setTime.html").permitAll() // Povolit hlavní stránku a statické soubory
                        .requestMatchers("/api/auth/**").permitAll() // Povolit registraci a login
                        .anyRequest().authenticated() // Ostatní URL vyžadují přihlášení
                )
                .formLogin(form -> form.disable()) // Zakázat defaultní login stránku Spring Security
                .csrf(csrf -> csrf.disable()); // Prozatím vypnout CSRF ochranu (nutné pro frontend requests)

        return http.build();
    }
}
