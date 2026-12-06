
package org.example.translatorservice;

import java.io.StringReader;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

import jakarta.json.Json;
import jakarta.json.JsonObject;
import jakarta.json.JsonReader;

public class TranslatorService {

    private static final String API_KEY =
            System.getenv("GEMINI_API_KEY");

    private static final String API_URL =
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";   
         private final HttpClient client = HttpClient.newHttpClient();

    public String translateToDarija(String text) throws Exception {

        if (API_KEY == null || API_KEY.isBlank()) {
            throw new IllegalStateException("GEMINI_API_KEY is not configured");
        }

        String prompt = """
                You are a professional Moroccan Darija translator.
                Translate the following text into natural Moroccan Darija.
                Use Arabic script.
                Keep the original meaning.
                Return only the translation, without explanations.

                Text: 
                """ + text;

        JsonObject requestBody = Json.createObjectBuilder()
                .add("contents", Json.createArrayBuilder()
                        .add(Json.createObjectBuilder()
                                .add("parts", Json.createArrayBuilder()
                                        .add(Json.createObjectBuilder()
                                                .add("text", prompt)))))
                .build();

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(API_URL))
                .timeout(Duration.ofSeconds(60))
                .header("Content-Type", "application/json")
                .header("x-goog-api-key", API_KEY)
                .POST(HttpRequest.BodyPublishers.ofString(
                        requestBody.toString()))
                .build();

        HttpResponse<String> response = client.send(
                request,
                HttpResponse.BodyHandlers.ofString()
        );

        if (response.statusCode() != 200) {
            throw new RuntimeException(
                    "Gemini API error " + response.statusCode()
                    + ": " + response.body()
            );
        }

        try (JsonReader reader =
                     Json.createReader(new StringReader(response.body()))) {

            JsonObject result = reader.readObject();

            return result
                    .getJsonArray("candidates")
                    .getJsonObject(0)
                    .getJsonObject("content")
                    .getJsonArray("parts")
                    .getJsonObject(0)
                    .getString("text");
        }
    }
}
