# Tester AI

Projekt automatyzacji testów wykorzystujący sztuczną inteligencję, działający w architekturze klient-serwer. Aplikacja posiada interfejs graficzny (panel użytkownika) zbudowany w frameworku Next.js oraz backend oparty na Express.js. Skrypt używa biblioteki [Stagehand](https://github.com/browserbasehq/stagehand) oraz modelu **Google Gemini** do automatycznego nawigowania po docelowej aplikacji webowej i weryfikacji jej poprawnego działania na podstawie poleceń wprowadzanych przez użytkownika.

## Funkcjonalności

* **Interfejs graficzny (Frontend):** Przejrzysty panel w przeglądarce pozwalający na definiowanie adresu URL aplikacji testowanej oraz dynamiczne dodawanie i edytowanie listy kroków testowych (promptów).
* **Inteligentna interpretacja:** Dzięki wykorzystaniu sztucznej inteligencji, agent potrafi samodzielnie interpretować polecenia tekstowe (np. "Wpisz 'Kraków' w pole wyszukiwania"), lokalizować odpowiednie elementy interfejsu, klikać je oraz sprawdzać stan aplikacji.
* **Natywna obsługa opóźnień:** Wbudowana obsługa komendy oczekiwania. Rozpoczęcie kroku od słowa "odczekaj" (np. "Odczekaj 5 sekund") powoduje fizyczne wstrzymanie testu na wskazany czas, co optymalizuje zużycie zasobów API sztucznej inteligencji.
* **Raportowanie wyników:** Po zakończonym teście, szczegółowe logi z wykonania każdego kroku (w formacie JSON) są wyświetlane bezpośrednio w oknie panelu użytkownika.

## Wymagania

* **Node.js** (w wersji 18 lub nowszej).
* Aktywne połączenie z internetem.
* Działająca lokalnie lub publicznie aplikacja webowa, którą chcesz przetestować.

## Instalacja i konfiguracja środowiska

1. Sklonuj repozytorium i przejdź do głównego katalogu projektu.
2. Zainstaluj wymagane zależności (obejmujące zarówno framework Next.js, jak i biblioteki backendowe):

    npm install

3. Utwórz plik `.env` w głównym katalogu projektu. Podaj w nim klucz API dla modelu Google Gemini, aby agent AI mógł poprawnie działać:

    GOOGLE_GENERATIVE_AI_API_KEY=twoj_klucz_api

## Proces testowania

Z racji podziału projektu na interfejs użytkownika oraz serwer wykonujący testy, do poprawnego przeprowadzenia testu konieczne jest uruchomienie poszczególnych elementów w osobnych oknach terminala. 

Oto kroki, jakie należy podjąć:

### Krok 1: Uruchomienie docelowej aplikacji
Jeśli testujesz własną aplikację, upewnij się, że jest ona uruchomiona na lokalnym serwerze. Zapisz lub skopiuj jej dokładny adres URL.

### Krok 2: Uruchomienie serwera API (Backend)
Serwer ten jest odpowiedzialny za komunikację z modelem Gemini oraz fizyczne otwieranie przeglądarki testującej.
1. Otwórz pierwsze okno terminala w głównym katalogu projektu.
2. Uruchom serwer komendą:

    npx tsx src/app/server.ts

*(Uwaga: Jeśli plik server.ts znajduje się bezpośrednio w głównym katalogu, użyj komendy: `npx tsx server.ts`)*. Po poprawnym uruchomieniu w konsoli pojawi się informacja o działaniu serwera na porcie 3001.

### Krok 3: Uruchomienie panelu użytkownika (Frontend)
Interfejs graficzny pozwala na wprowadzanie danych do testu.
1. Otwórz drugie, nowe okno terminala w głównym katalogu projektu.
2. Uruchom aplikację Next.js komendą:

    npm run dev

### Krok 4: Przeprowadzenie testu
1. Otwórz przeglądarkę internetową i przejdź pod adres panelu użytkownika (zazwyczaj jest to `http://localhost:3000`).
2. W polu "URL aplikacji do testowania" wprowadź adres z Kroku 1.
3. W sekcji kroków testowych wprowadź precyzyjne instrukcje dla sztucznej inteligencji. Każde zadanie to osobny krok. Możesz używać komend bezpośrednich (np. "Kliknij przycisk Zapisz") lub poleceń czasowych ("Odczekaj 3 sekundy").
4. Kliknij przycisk "Uruchom test". 

W terminalu backendu (z Kroku 2) będziesz mógł na bieżąco śledzić postępy agenta. Po zakończeniu wszystkich operacji, przeglądarka testująca zostanie zamknięta, a wyniki pojawią się w specjalnej sekcji na dole panelu użytkownika.