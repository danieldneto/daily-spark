package br.com.dailyspark.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

@Service
public class QuoteService implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(QuoteService.class);
    private static final DateTimeFormatter HH_MM = DateTimeFormatter.ofPattern("HH:mm");

    public record QuoteDto(
            Long id,
            String text,
            String author,
            String category,
            boolean fromCommunity,
            String createdAt
    ) {}

    public record SubscriptionDto(
            Long id,
            String email,
            String notifyTime,
            boolean active
    ) {}

    private final JdbcTemplate jdbc;
    private final JavaMailSender mailSender;

    @Value("${spring.mail.host:}")
    private String smtpHost;

    @Value("${app.mail.from:noreply@dailyspark.local}")
    private String mailFrom;

    public QuoteService(JdbcTemplate jdbc, ObjectProvider<JavaMailSender> mailSenderProvider) {
        this.jdbc = jdbc;
        this.mailSender = mailSenderProvider.getIfAvailable();
    }

    @Override
    public void run(String... args) {
        Integer count = jdbc.queryForObject("SELECT COUNT(*) FROM quotes", Integer.class);
        if (count != null && count > 0) return;

        List<String[]> seed = List.of(
                new String[]{"Pequenos passos consistentes todos os dias constroem resultados extraordinários.", "Provérbio", "Disciplina"},
                new String[]{"A coragem não é a ausência do medo, mas a decisão de avançar apesar dele.", "Ambrose Redmoon", "Coragem"},
                new String[]{"Feito com constância supera perfeito que nunca saiu do papel.", "Comunidade", "Foco"},
                new String[]{"Não espere condições perfeitas para começar; começar melhora as condições.", "Alan Cohen", "Ação"},
                new String[]{"Cada manhã traz uma página em branco. Escolha escrever algo de que você se orgulhe.", "DailySpark", "Recomeço"},
                new String[]{"A disciplina é a ponte silenciosa entre seus objetivos e suas conquistas.", "Jim Rohn", "Disciplina"},
                new String[]{"Quando você cuida do processo, o resultado vira consequência natural.", "DailySpark", "Foco"},
                new String[]{"Descanse se precisar, mas nunca desista do caminho que faz sentido para você.", "Comunidade", "Superação"},
                new String[]{"A gratidão transforma o que temos hoje em mais do que suficiente.", "Melody Beattie", "Gratidão"},
                new String[]{"Grandes mudanças começam no instante em que você decide fazer diferente hoje.", "DailySpark", "Coragem"},
                new String[]{"O progresso de 1% ao dia parece invisível na primeira semana e imparável no primeiro ano.", "James Clear", "Disciplina"},
                new String[]{"Você já superou 100% dos dias difíceis que enfrentou até aqui.", "Comunidade", "Superação"}
        );

        String now = Instant.now().toString();
        for (String[] row : seed) {
            jdbc.update(
                    "INSERT INTO quotes (text, author, category, from_community, created_at) VALUES (?, ?, ?, 0, ?)",
                    row[0], row[1], row[2], now
            );
        }
        log.info("DailySpark: {} frases motivacionais iniciais carregadas.", seed.size());
    }

    public QuoteDto getQuoteOfTheDay() {
        List<QuoteDto> all = listQuotes(null);
        if (all.isEmpty()) {
            return new QuoteDto(0L, "Comece hoje com calma e propósito.", "DailySpark", "Inspiração", false, Instant.now().toString());
        }
        long daySeed = LocalDate.now().toEpochDay();
        int idx = (int) Math.floorMod(daySeed, all.size());
        return all.get(idx);
    }

    public QuoteDto getRandomQuote() {
        List<QuoteDto> list = jdbc.query(
                "SELECT * FROM quotes ORDER BY RANDOM() LIMIT 1",
                (rs, rowNum) -> new QuoteDto(
                        rs.getLong("id"),
                        rs.getString("text"),
                        rs.getString("author"),
                        rs.getString("category"),
                        rs.getInt("from_community") == 1,
                        rs.getString("created_at")
                )
        );
        return list.isEmpty() ? getQuoteOfTheDay() : list.get(0);
    }

    public List<QuoteDto> listQuotes(Boolean onlyCommunity) {
        String sql = Boolean.TRUE.equals(onlyCommunity)
                ? "SELECT * FROM quotes WHERE from_community = 1 ORDER BY id DESC"
                : "SELECT * FROM quotes ORDER BY id ASC";
        return jdbc.query(sql, (rs, rowNum) -> new QuoteDto(
                rs.getLong("id"),
                rs.getString("text"),
                rs.getString("author"),
                rs.getString("category"),
                rs.getInt("from_community") == 1,
                rs.getString("created_at")
        ));
    }

    public QuoteDto createQuote(String text, String author, String category) {
        String cleanText = text == null ? "" : text.trim();
        if (cleanText.length() < 8 || cleanText.length() > 400) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A frase deve ter entre 8 e 400 caracteres.");
        }
        String cleanAuthor = (author == null || author.isBlank()) ? "Anônimo" : author.trim();
        if (cleanAuthor.length() > 60) cleanAuthor = cleanAuthor.substring(0, 60);

        String cleanCat = (category == null || category.isBlank()) ? "Inspiração" : category.trim();
        String now = Instant.now().toString();

        KeyHolder kh = new GeneratedKeyHolder();
        String finalAuthor = cleanAuthor;
        String finalCat = cleanCat;
        jdbc.update(con -> {
            PreparedStatement ps = con.prepareStatement(
                    "INSERT INTO quotes (text, author, category, from_community, created_at) VALUES (?, ?, ?, 1, ?)",
                    Statement.RETURN_GENERATED_KEYS
            );
            ps.setString(1, cleanText);
            ps.setString(2, finalAuthor);
            ps.setString(3, finalCat);
            ps.setString(4, now);
            return ps;
        }, kh);

        long id = kh.getKey() != null ? kh.getKey().longValue() : 0L;
        return new QuoteDto(id, cleanText, finalAuthor, finalCat, true, now);
    }

    public SubscriptionDto upsertSubscription(String email, String notifyTime) {
        String cleanEmail = email == null ? "" : email.trim().toLowerCase();
        if (!cleanEmail.contains("@") || cleanEmail.length() < 5) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Informe um e-mail válido.");
        }
        String cleanTime = (notifyTime == null || !notifyTime.matches("^([01]\\d|2[0-3]):[0-5]\\d$"))
                ? "08:00"
                : notifyTime;

        jdbc.update("""
                INSERT INTO subscriptions (email, notify_time, active, created_at)
                VALUES (?, ?, 1, ?)
                ON CONFLICT(email) DO UPDATE SET notify_time = excluded.notify_time, active = 1
                """, cleanEmail, cleanTime, Instant.now().toString());

        return jdbc.queryForObject(
                "SELECT id, email, notify_time, active FROM subscriptions WHERE email = ?",
                (rs, rowNum) -> new SubscriptionDto(
                        rs.getLong("id"),
                        rs.getString("email"),
                        rs.getString("notify_time"),
                        rs.getInt("active") == 1
                ),
                cleanEmail
        );
    }

    public boolean unsubscribe(String email) {
        if (email == null || email.isBlank()) return false;
        int updated = jdbc.update(
                "UPDATE subscriptions SET active = 0 WHERE email = ?",
                email.trim().toLowerCase()
        );
        return updated > 0;
    }

    public Map<String, Object> sendTestEmail(String email) {
        String cleanEmail = email == null ? "" : email.trim().toLowerCase();
        if (!cleanEmail.contains("@")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Informe um e-mail válido.");
        }
        QuoteDto quote = getQuoteOfTheDay();
        boolean sentReal = dispatchEmail(cleanEmail, quote);
        return Map.of(
                "status", sentReal ? "sent" : "simulated",
                "smtpConfigured", isSmtpConfigured(),
                "email", cleanEmail,
                "message", sentReal
                        ? "E-mail enviado com sucesso para " + cleanEmail + "!"
                        : "Modo demonstração (SMTP não configurado): e-mail simulado com sucesso para " + cleanEmail + "!",
                "quote", quote
        );
    }

    public Map<String, Object> getHealth() {
        Integer quotes = jdbc.queryForObject("SELECT COUNT(*) FROM quotes", Integer.class);
        Integer subs = jdbc.queryForObject("SELECT COUNT(*) FROM subscriptions WHERE active = 1", Integer.class);
        return Map.of(
                "status", "ok",
                "quotes", quotes != null ? quotes : 0,
                "activeSubscriptions", subs != null ? subs : 0,
                "smtpConfigured", isSmtpConfigured()
        );
    }

    // Verifica a cada minuto quais assinantes têm horário agendado para agora
    @Scheduled(fixedDelay = 60_000)
    public void dispatchScheduledEmails() {
        String currentHm = LocalTime.now().format(HH_MM);
        String today = LocalDate.now().toString();

        List<Map<String, Object>> due = jdbc.queryForList("""
                SELECT id, email FROM subscriptions
                WHERE active = 1 AND notify_time = ? AND (last_sent_date IS NULL OR last_sent_date != ?)
                """, currentHm, today);

        if (due.isEmpty()) return;
        QuoteDto quote = getQuoteOfTheDay();

        for (Map<String, Object> row : due) {
            long id = ((Number) row.get("id")).longValue();
            String email = (String) row.get("email");
            dispatchEmail(email, quote);
            jdbc.update("UPDATE subscriptions SET last_sent_date = ? WHERE id = ?", today, id);
        }
    }

    private boolean isSmtpConfigured() {
        return smtpHost != null && !smtpHost.isBlank() && mailSender != null;
    }

    private boolean dispatchEmail(String to, QuoteDto quote) {
        if (!isSmtpConfigured()) {
            log.info("[SMTP SIMULADO] Para: {} | Frase: \"{}\" — {}", to, quote.text(), quote.author());
            return false;
        }
        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setFrom(mailFrom);
            msg.setTo(to);
            msg.setSubject("✨ Sua frase motivacional de hoje — DailySpark");
            msg.setText("\"" + quote.text() + "\"\n\n— " + quote.author() + " (" + quote.category() + ")\n\nTenha um excelente dia!");
            mailSender.send(msg);
            log.info("E-mail motivacional enviado para {}", to);
            return true;
        } catch (Exception ex) {
            log.warn("Falha ao enviar e-mail para {}: {}", to, ex.getMessage());
            return false;
        }
    }
}
