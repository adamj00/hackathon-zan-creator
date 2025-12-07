package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/accident-notification")
@RequiredArgsConstructor
public class AccidentNotificationPdfController {
    private final AccidentNotificationQueryService queryService;
    private final AccidentNotificationPdfService pdfService;

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> getAccidentNotificationPdf(@PathVariable Long id) {
        AccidentNotificationView view = queryService.findById(id);
        if (view == null) {
            return ResponseEntity.notFound().build();
        }
        byte[] pdf = pdfService.generatePdf(view);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=accident_notification_" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}

