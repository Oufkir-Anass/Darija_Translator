# Darija Translator

An AI-powered translation system that converts text from English
language into Moroccan Darija using the Google Gemini API.

The project provides one central REST API and multiple client
applications. Each client sends text to the backend, receives the Darija
translation, and displays it to the user.

## Project Structure

``` text
Darija_Translator/
│
├── Clients/
│   ├── PHP Client
│   ├── Python Client
│   ├── Chrome Extension
│   └── React Native Mobile App
│
├── Maven_project/
│   └── TranslatorService/
│       └── Java Jakarta REST API
│
├── UML/
│   ├── Class Diagram
│   └── Deployment Diagram
│
└── Github_Video_Links.txt
```

> The `Clients` folder contains the client applications. The
> `Maven_project/TranslatorService` folder contains the backend REST
> API. The `UML` folder contains the system diagrams. The
> `Github_Video_Links.txt` file contains links related to the project
> demonstration videos.

## Main Features

-   Translate text into Moroccan Darija.
-   Use Google Gemini to generate translations.
-   Provide a central REST API for all client applications.
-   Support different platforms through separate clients.
-   Protect API endpoints with Basic Authentication.
-   Configure cross-origin requests for supported clients.

## Technologies

### Backend

-   Java
-   Jakarta REST (JAX-RS)
-   Maven
-   WildFly
-   Google Gemini API
-   HTTP Basic Authentication
-   CORS

### Client Applications

-   PHP
-   Python
-   JavaScript / Chrome Extension
-   React Native

### Design and Documentation

-   UML
-   PlantUML

## How the System Works

1.  The user enters or selects text in one of the client applications.
2.  The client sends the text to the REST API.
3.  The backend checks the user's authentication.
4.  The translation service prepares a prompt and sends a request to
    Google Gemini.
5.  Gemini returns the translation in Moroccan Darija.
6.  The backend sends the result to the client.
7.  The client displays the translated text.

## Backend API

**Endpoint**

``` http
POST http://localhost:8080/TranslatorService/api/translator/translate
```

**Request header**

``` http
Content-Type: text/plain
```

**Request body**

Send the text to translate as plain text.

The endpoint is protected with HTTP Basic Authentication. Use an
authorized account when testing the API.

### Example with cURL

``` bash
curl --noproxy "*" -u translator:YOUR_PASSWORD \
  -X POST "http://localhost:8080/TranslatorService/api/translator/translate" \
  -H "Content-Type: text/plain" \
  -d "Hello, how are you?"
```

Replace `YOUR_PASSWORD` with your local WildFly user's password. Never
publish passwords or API keys in this repository.

## Configuration

The backend uses the `GEMINI_API_KEY` environment variable to access
Google Gemini.

Set this variable in your local environment before running the backend.
Do not write the real API key directly in source code, README files,
screenshots, or Git commits.

The backend is deployed on WildFly. Make sure the server is running and
the application is deployed before starting the clients.

## Running the Project

1.  Configure the `GEMINI_API_KEY` environment variable.
2.  Build and deploy the `TranslatorService` Maven project on WildFly.
3.  Check that the REST API is available at the endpoint shown above.
4.  Open the client application you want to use from the `Clients`
    folder.
5.  Configure the client with the correct backend address and authorized
    credentials.
6.  Enter text and test the translation.

For the mobile application, the backend address may need to use your
computer's local network IP address when testing on a physical phone. Do
not use `localhost` on the phone to refer to the computer.

## UML Diagrams

The `UML` folder contains diagrams that describe the system:

-   **Class Diagram:** shows the main backend components and their
    relationships with the clients and Gemini API.
-   **Deployment Diagram:** shows where the clients, backend server, and
    external Gemini service run.

## Demo Video

The demonstration video is shared separately because large video files
should not be committed to the Git repository.

Open `Github_Video_Links.txt` to access the project video links.

## Security Notes

-   Keep the Gemini API key private.
-   Do not commit real passwords or authentication credentials.
-   Use HTTPS when deploying the API outside a local development
    environment.
-   Basic Authentication must be protected by HTTPS because its
    credentials are not encrypted by the authentication scheme itself.
-   Restrict CORS origins to trusted clients in production.

## Project Status

This repository contains the backend REST API, client applications, UML
diagrams, and links to the project demonstration.

## Authors

Project developed as an academic project.

------------------------------------------------------------------------

**Darija Translator --- AI-Powered Moroccan Darija Translation**
