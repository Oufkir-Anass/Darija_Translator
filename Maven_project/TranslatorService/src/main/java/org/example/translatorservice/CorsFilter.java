package org.example.translatorservice;

import java.io.IOException;

import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.container.ContainerResponseFilter;
import jakarta.ws.rs.container.PreMatching;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.Provider;

@Provider
@PreMatching
public class CorsFilter implements ContainerRequestFilter, ContainerResponseFilter {

    private void addCorsHeaders(
            ContainerRequestContext request,
            jakarta.ws.rs.core.MultivaluedMap<String, Object> headers) {

        String origin = request.getHeaderString("Origin");

        if (origin != null && (origin.startsWith("chrome-extension://") || origin.equals("http://localhost:3000"))) {
            headers.putSingle("Access-Control-Allow-Origin", origin);
            headers.putSingle("Vary", "Origin");
            headers.putSingle("Access-Control-Allow-Methods", "POST, OPTIONS");
            headers.putSingle("Access-Control-Allow-Headers", "Content-Type, Authorization");
        }
    }

    @Override
    public void filter(ContainerRequestContext request) throws IOException {

        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {

            Response.ResponseBuilder response = Response.noContent();

            String origin = request.getHeaderString("Origin");

            if (origin != null && origin.startsWith("chrome-extension://")) {
                response.header("Access-Control-Allow-Origin", origin);
                response.header("Vary", "Origin");
                response.header("Access-Control-Allow-Methods", "POST, OPTIONS");
                response.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
                response.header("Access-Control-Max-Age", "3600");
            }

            request.abortWith(response.build());
        } 
    }

    @Override
    public void filter(
            ContainerRequestContext request,
            ContainerResponseContext response) throws IOException {

        addCorsHeaders(request, response.getHeaders());
    }
}