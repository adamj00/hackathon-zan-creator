package pl.ajarzab.hackathon_backend.accidentnotification.application;

import com.lowagie.text.*;
import com.lowagie.text.Font;
import com.lowagie.text.Rectangle;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;
import pl.ajarzab.hackathon_backend.accidentnotification.application.dto.*;

import java.awt.*;
import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAccessor;
import java.util.List;

@Service
public class AccidentNotificationPdfService {

    // ===== FORMATOWANIE DATY =====
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm");

    // ===== KOLORY =====
    private static final Color MAIN_COLOR = new Color(30, 70, 140);
    private static final Color SECTION_BG_COLOR = new Color(245, 250, 255);
    private static final Color LABEL_BG_COLOR = new Color(250, 250, 250);
    private static final Color BORDER_COLOR = new Color(210, 210, 210);
    private static final Color TEXT_COLOR = new Color(40, 40, 40);

    // ===== CZCIONKI =====
    // Upewnij się, że masz obsługę polskich znaków. HELVETICA w standardzie może nie mieć polskich liter.
    // Jeśli brakuje ogonków, trzeba użyć BaseFont z plikiem .ttf (np. Arial).
    private static final Font TITLE_FONT = new Font(Font.HELVETICA, 18, Font.BOLD, MAIN_COLOR);
    private static final Font SECTION_FONT = new Font(Font.HELVETICA, 12, Font.BOLD, MAIN_COLOR);
    private static final Font LABEL_FONT = new Font(Font.HELVETICA, 9, Font.BOLD, new Color(70, 70, 70));
    private static final Font VALUE_FONT = new Font(Font.HELVETICA, 9, Font.NORMAL, TEXT_COLOR);
    private static final Font SUBSECTION_FONT = new Font(Font.HELVETICA, 10, Font.BOLD, new Color(60, 60, 60));

    // ===== GŁÓWNA METODA =====

    public byte[] generatePdf(AccidentNotificationView view) {
        Document doc = new Document(PageSize.A4, 40, 40, 40, 40);
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(doc, out);
            doc.open();

            addTitle(doc, "Zgłoszenie wypadku nr " + view.getId());

            addSection(doc, "Podsumowanie zgłoszenia", createTwoColumnTable(List.of(
                    createRow("Status", fmt(view.getStatus())),
                    createRow("Data utworzenia", fmt(view.getCreatedAt())),
                    createRow("Data zgłoszenia", fmt(view.getSubmittedAt()))
            )));

            addSection(doc, "Poszkodowany", createTwoColumnTable(extractPersonData(view.getInjuredPerson())));
            addPersonSubsections(doc, view.getInjuredPerson());

            addSection(doc, "Firma", createTwoColumnTable(extractBusinessData(view.getBusinessInfo())));

            addSection(doc, "Zgłaszający", createTwoColumnTable(extractReporterData(view.getReporter())));
            addPersonSubsections(doc, view.getReporter());

            addSection(doc, "Szczegóły wypadku", createTwoColumnTable(extractAccidentData(view.getAccidentDetails())));

            addSection(doc, "Postępowanie", createTwoColumnTable(extractProceedingData(view.getProceeding())));

            addSection(doc, "Maszyna", createTwoColumnTable(extractMachineData(view.getMachine())));

            addSection(doc, "Świadkowie", createWitnessesTable(view.getWitnesses()));

            doc.close();

        } catch (Exception e) {
            throw new RuntimeException("Błąd podczas generowania PDF: " + e.getMessage(), e);
        }

        return out.toByteArray();
    }

    // ===== ELEMENTY STRUKTURY =====

    private void addTitle(Document doc, String title) throws DocumentException {
        Paragraph p = new Paragraph(title, TITLE_FONT);
        p.setAlignment(Element.ALIGN_CENTER);
        p.setSpacingAfter(20);
        doc.add(p);
    }

    private void addSection(Document doc, String title, Element content) throws DocumentException {
        PdfPTable wrapper = new PdfPTable(1);
        wrapper.setWidthPercentage(100);
        wrapper.setSpacingAfter(15);

        // Nagłówek sekcji
        PdfPCell header = new PdfPCell(new Phrase(title, SECTION_FONT));
        header.setBackgroundColor(SECTION_BG_COLOR);
        header.setPadding(6);
        header.setBorder(Rectangle.BOTTOM);
        header.setBorderColor(BORDER_COLOR);
        wrapper.addCell(header);

        // Treść sekcji
        PdfPCell body = new PdfPCell();
        body.setBorder(Rectangle.NO_BORDER);
        body.setPadding(5);
        body.setPaddingTop(10);
        body.addElement(content);
        wrapper.addCell(body);

        doc.add(wrapper);
    }

    // ===== TABELE =====

    private PdfPTable createTwoColumnTable(List<PdfPCell[]> rows) throws DocumentException {
        PdfPTable t = new PdfPTable(2);
        t.setWidthPercentage(100);
        // Ustawienie proporcji kolumn: 30% etykieta, 70% wartość
        t.setWidths(new float[]{3f, 7f});

        for (PdfPCell[] row : rows) {
            t.addCell(row[0]);
            t.addCell(row[1]);
        }
        return t;
    }

    private PdfPCell[] createRow(String label, String value) {
        return new PdfPCell[]{
                createLabelCell(label),
                createValueCell(value)
        };
    }

    private PdfPCell createLabelCell(String text) {
        PdfPCell c = new PdfPCell(new Phrase(text, LABEL_FONT));
        c.setBackgroundColor(LABEL_BG_COLOR);
        c.setPadding(6);
        c.setBorderColor(BORDER_COLOR);
        c.setVerticalAlignment(Element.ALIGN_MIDDLE);
        return c;
    }

    private PdfPCell createValueCell(String text) {
        PdfPCell c = new PdfPCell(new Phrase(text != null && !text.isBlank() ? text : "-", VALUE_FONT));
        c.setPadding(6);
        c.setBorderColor(BORDER_COLOR);
        c.setVerticalAlignment(Element.ALIGN_MIDDLE);
        return c;
    }

    // ===== EKSTRAKCJA DANYCH (POPRAWIONE) =====

    private List<PdfPCell[]> extractPersonData(InjuredPersonDto p) {
        // Zmiana: wymuszenie typu List.<PdfPCell[]>of
        if (p == null) return List.<PdfPCell[]>of(createRow("Informacja", "Brak danych poszkodowanego"));
        return List.of(
                createRow("Imię", p.getFirstName()),
                createRow("Nazwisko", p.getLastName()),
                createRow("PESEL", p.getPesel()),
                createRow("Telefon", p.getPhoneNumber()),
                createRow("Data urodzenia", fmt(p.getDateOfBirth()))
        );
    }

    private List<PdfPCell[]> extractReporterData(ReporterDto p) {
        if (p == null) return List.<PdfPCell[]>of(createRow("Informacja", "Brak danych zgłaszającego"));
        return List.of(
                createRow("Imię", p.getFirstName()),
                createRow("Nazwisko", p.getLastName()),
                createRow("PESEL", p.getPesel()),
                createRow("Telefon", p.getPhoneNumber()),
                createRow("Data urodzenia", fmt(p.getDateOfBirth()))
        );
    }

    private List<PdfPCell[]> extractBusinessData(BusinessInfoDto b) {
        if (b == null) return List.<PdfPCell[]>of(createRow("Informacja", "Brak danych firmy"));
        return List.of(
                createRow("Nazwa firmy", b.getBusinessName()),
                createRow("NIP", b.getNip()),
                createRow("REGON", b.getRegon()),
                createRow("Telefon", b.getBusinessPhoneNumber()),
                createRow("Adres", formatAddress(b.getBusinessAddress()))
        );
    }

    private List<PdfPCell[]> extractAccidentData(AccidentDetailsDto d) {
        if (d == null) return List.<PdfPCell[]>of(createRow("Informacja", "Brak szczegółów wypadku"));
        return List.of(
                createRow("Data wypadku", fmt(d.getAccidentDate())),
                createRow("Godzina", fmt(d.getAccidentTime())),
                createRow("Miejsce", d.getPlaceDescription()),
                createRow("Okoliczności", d.getCircumstancesDescription()),
                createRow("Przyczyna", d.getCauseDescription()),
                createRow("Obrażenia", d.getInjuriesDescription())
        );
    }

    private List<PdfPCell[]> extractProceedingData(ProceedingInfoDto p) {
        if (p == null) return List.<PdfPCell[]>of(createRow("Informacja", "Brak postępowania"));
        return List.of(
                createRow("Typ organu", p.getAuthorityType()),
                createRow("Nazwa organu", p.getAuthorityName()),
                createRow("Adres organu", formatAddress(p.getAuthorityAddress())),
                createRow("Numer sprawy", p.getCaseNumber())
        );
    }

    private List<PdfPCell[]> extractMachineData(MachineInvolvedDto m) {
        if (m == null) return List.<PdfPCell[]>of(createRow("Informacja", "Brak maszyny"));
        return List.of(
                createRow("Nazwa maszyny", m.getName()),
                createRow("Typ maszyny", m.getType())
        );
    }

    private PdfPTable createWitnessesTable(List<WitnessDto> list) {
        PdfPTable t = new PdfPTable(3);
        t.setWidthPercentage(100);
        t.setSpacingBefore(5);

        // Nagłówki
        t.addCell(createLabelCell("Imię"));
        t.addCell(createLabelCell("Nazwisko"));
        t.addCell(createLabelCell("Telefon"));

        if (list == null || list.isEmpty()) {
            PdfPCell empty = new PdfPCell(new Phrase("Brak świadków", VALUE_FONT));
            empty.setColspan(3);
            empty.setHorizontalAlignment(Element.ALIGN_CENTER);
            empty.setPadding(10);
            empty.setBorderColor(BORDER_COLOR);
            t.addCell(empty);
            return t;
        }

        for (WitnessDto w : list) {
            t.addCell(createValueCell(w.getFirstName()));
            t.addCell(createValueCell(w.getLastName()));
            t.addCell(createValueCell(w.getPhoneNumber()));
        }

        return t;
    }

    // ===== PODSEKCJE (Adresy, Dokumenty) =====

    private void addPersonSubsections(Document doc, Object personDto) throws DocumentException {
        // Pattern Matching for instanceof (Java 16+)
        if (personDto instanceof InjuredPersonDto i) {
            addSubSection(doc, "Adres zamieszkania", i.getResidenceAddress());
            addSubSection(doc, "Ostatni adres w Polsce", i.getLastPolishAddress());
            addSubSection(doc, "Adres korespondencyjny", i.getCorrespondenceAddress());
            addSubSection(doc, "Dokument tożsamości", i.getIdentityDocument());
        } else if (personDto instanceof ReporterDto r) {
            addSubSection(doc, "Adres zamieszkania", r.getResidenceAddress());
            addSubSection(doc, "Ostatni adres w Polsce", r.getLastPolishAddress());
            addSubSection(doc, "Adres korespondencyjny", r.getCorrespondenceAddress());
            addSubSection(doc, "Dokument tożsamości", r.getIdentityDocument());
        }
    }

    private void addSubSection(Document doc, String title, Object content) throws DocumentException {
        if (content == null) return;

        Paragraph p = new Paragraph(title, SUBSECTION_FONT);
        p.setSpacingBefore(10);
        p.setSpacingAfter(4);
        p.setIndentationLeft(5);
        doc.add(p);

        PdfPTable t = new PdfPTable(2);
        t.setWidthPercentage(95);
        t.setWidths(new float[]{3f, 7f});
        t.setHorizontalAlignment(Element.ALIGN_CENTER);

        if (content instanceof AddressDto a) {
            t.addCell(createLabelCell("Ulica"));
            t.addCell(createValueCell(a.getStreet()));
            t.addCell(createLabelCell("Nr budynku"));
            t.addCell(createValueCell(a.getBuildingNumber()));
            t.addCell(createLabelCell("Nr lokalu"));
            t.addCell(createValueCell(a.getApartmentNumber()));
            t.addCell(createLabelCell("Kod pocztowy"));
            t.addCell(createValueCell(a.getPostalCode()));
            t.addCell(createLabelCell("Miasto"));
            t.addCell(createValueCell(a.getCity()));
            t.addCell(createLabelCell("Kraj"));
            t.addCell(createValueCell(a.getCountry()));
        } else if (content instanceof IdentityDocumentDto d) {
            t.addCell(createLabelCell("Typ dokumentu"));
            t.addCell(createValueCell(d.getType()));
            t.addCell(createLabelCell("Seria"));
            t.addCell(createValueCell(d.getSeries()));
            t.addCell(createLabelCell("Numer"));
            t.addCell(createValueCell(d.getNumber()));
        }

        doc.add(t);
    }

    // ===== HELPERY =====

    private String fmt(Object o) {
        if (o == null) return "-";
        if (o instanceof TemporalAccessor) {
            try {
                return DATE_FORMATTER.format((TemporalAccessor) o);
            } catch (Exception e) {
                return o.toString(); // Fallback jeśli formatowanie się nie uda
            }
        }
        return o.toString();
    }

    private String formatAddress(AddressDto a) {
        if (a == null) return "-";
        StringBuilder sb = new StringBuilder();
        if (a.getStreet() != null) sb.append(a.getStreet()).append(" ");
        if (a.getBuildingNumber() != null) sb.append(a.getBuildingNumber());
        if (a.getApartmentNumber() != null) sb.append("/").append(a.getApartmentNumber());
        if (!sb.isEmpty()) sb.append(", ");
        if (a.getPostalCode() != null) sb.append(a.getPostalCode()).append(" ");
        if (a.getCity() != null) sb.append(a.getCity());

        String result = sb.toString().trim();
        return result.endsWith(",") ? result.substring(0, result.length() - 1) : result;
    }
}