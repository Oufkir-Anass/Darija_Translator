
package org.example.translatorservice;

import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.core.MediaType;

@Path("/translator")
public class TranslatorResource {

    private final TranslatorService service = new TranslatorService();

    @POST
    @Path("/translate")
    @Consumes(MediaType.TEXT_PLAIN)
    @Produces(MediaType.TEXT_PLAIN)
    public String translate(String text) {
        try {
            return service.translateToDarija(text);
        } catch (Exception e) {
            e.printStackTrace();
            throw new WebApplicationException(
                    "Translation failed: " + e.getMessage(),
                    500
            );
}
    }
}
