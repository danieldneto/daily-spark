package br.com.dailyspark.controller;

import br.com.dailyspark.service.QuoteService;
import br.com.dailyspark.service.QuoteService.QuoteDto;
import br.com.dailyspark.service.QuoteService.SubscriptionDto;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ApiController {

    private final QuoteService service;

    public ApiController(QuoteService service) {
        this.service = service;
    }

    public record CreateQuoteRequest(String text, String author, String category) {}
    public record SubscribeRequest(String email, String notifyTime) {}
    public record TestEmailRequest(String email) {}

    @GetMapping("/health")
    public Map<String, Object> health() {
        return service.getHealth();
    }

    @GetMapping("/quotes/today")
    public QuoteDto today() {
        return service.getQuoteOfTheDay();
    }

    @GetMapping("/quotes/random")
    public QuoteDto random() {
        return service.getRandomQuote();
    }

    @GetMapping("/quotes")
    public List<QuoteDto> list(@RequestParam(required = false) Boolean community) {
        return service.listQuotes(community);
    }

    @PostMapping("/quotes")
    @ResponseStatus(HttpStatus.CREATED)
    public QuoteDto create(@RequestBody CreateQuoteRequest req) {
        return service.createQuote(req.text(), req.author(), req.category());
    }

    @PostMapping("/subscriptions")
    @ResponseStatus(HttpStatus.CREATED)
    public SubscriptionDto subscribe(@RequestBody SubscribeRequest req) {
        return service.upsertSubscription(req.email(), req.notifyTime());
    }

    @DeleteMapping("/subscriptions")
    public Map<String, Object> unsubscribe(@RequestParam String email) {
        return Map.of("unsubscribed", service.unsubscribe(email));
    }

    @PostMapping("/subscriptions/test")
    public Map<String, Object> testEmail(@RequestBody TestEmailRequest req) {
        return service.sendTestEmail(req.email());
    }
}
