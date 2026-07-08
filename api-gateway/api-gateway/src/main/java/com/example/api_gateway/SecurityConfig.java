package com.example.api_gateway;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.oauth2.server.resource.authentication.ReactiveJwtAuthenticationConverterAdapter;
import org.springframework.security.web.server.SecurityWebFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
@EnableWebFluxSecurity
public class SecurityConfig {
    
    @Value("${keycloak.client-id:frontend-client}")
    private String clientId;
    
    @Bean
    public SecurityWebFilterChain securityWebFilterChain(ServerHttpSecurity http) {
        return http
                .csrf(csrf -> csrf.disable())
                .authorizeExchange(exchange -> exchange
                        // Public endpoints
                        .pathMatchers("/eureka/**").permitAll()
                        .pathMatchers(HttpMethod.GET, "/api/product", "/api/product/**").permitAll()
                        
                        // Admin-only endpoints
                        .pathMatchers(HttpMethod.POST, "/api/product/**").hasAnyAuthority("ROLE_merchant", "ROLE_app_admin")
                        .pathMatchers(HttpMethod.PUT, "/api/product/**").hasAnyAuthority("ROLE_merchant", "ROLE_app_admin")
                        .pathMatchers(HttpMethod.DELETE, "/api/product/**").hasAnyAuthority("ROLE_merchant", "ROLE_app_admin")
                        .pathMatchers(HttpMethod.GET, "/api/order/all").hasAnyAuthority("ROLE_merchant", "ROLE_app_admin")
                        .pathMatchers(HttpMethod.PUT, "/api/order/**").hasAnyAuthority("ROLE_merchant", "ROLE_app_admin")
                        
                        // Authenticated user endpoints
                        .pathMatchers("/api/order/**").authenticated()
                        
                        // All other requests require authentication
                        .anyExchange().authenticated()
                )
                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(jwt -> jwt.jwtAuthenticationConverter(
                                new ReactiveJwtAuthenticationConverterAdapter(new JwtRoleConverter(clientId))
                        ))
                );

        return http.build();
    }

    @Bean
    public CorsWebFilter corsWebFilter() {
        CorsConfiguration corsConfig = new CorsConfiguration();
        corsConfig.setAllowedOrigins(List.of("http://localhost:3000"));
        corsConfig.setMaxAge(3600L);
        corsConfig.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        corsConfig.setAllowedHeaders(Arrays.asList("*"));
        corsConfig.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", corsConfig);

        return new CorsWebFilter(source);
    }
}

