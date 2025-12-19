# Aplikacja Multi-User CMS

Aplikacja webowa CRUD z Node.js, Express oraz MongoDB

## Opis

Aplikacja umożliwiająca tworzenie, edytowanie oraz usuwanie użytkowników, a w tym dla każdego użytkownika - tworzenie, edytowanie, usuwanie własnych stron internetowych.

## Funkcjonalności

### Użytkownicy

- Rejestracja nowego użytkownika
- Logowanie i wylogowywanie
- Edycja danych użytkownika
- Usuwanie konta użytkownika

### Strony użytkownika

- Tworzenie własnych stron
- Edycja treści stron
- Usuwanie stron
- Automatyczne generowanie slugów
- Sortowanie stron (np. po tytule lub dacie utworzenia)

### Dostęp i bezpieczeństwo

- Walidacja danych wejściowych
- Unikalne identyfikatory użytkowników
- Izolacja danych między użytkownikami

### Ogólne
- Obsługa błędów (404, brak dostępu)
- Przekierowania po akcjach CRUD

## Konfiguracja aplikacji

### Instalacja

Zainstalować repozytorium oraz wyodrębnić wszystkie pliki do dowolnego katalogu. 

W katalogu aplikacji muszą się znaleźć:

- Foldery: `public`, `src`

- Pliki: `docker.txt`, `LICENSE`, `README.md`, `package.json`

### Konfiguracja zależności 

Po zainstalowaniu zawartości repozytorium należy postępować następująco (dostosowane dla środowiska `Visual Studio Code`):

1. Otworzyć katalog zawierający cały kod aplikacji (w `Visual Studio Code` klikając `File -> Open Folder...` albo kombinacją `Ctrl + K` `Ctrl + O`).

2. Otworzyć terminal (w `Visual Studio Code` to `Terminal -> New Terminal` lub kombinacja `` Ctrl + ` ``).

3. Wpisać komendy (w `cmd`) dla zainstalowania modułów niezbędnych do działania aplikacji:

    ```cmd
    npm install
    ```

    Powyższa komenda:
    - zainstaluje moduły: `ejs`, `express`, `mongodb`;
    - zdefiniuje plik o nazwie `package-lock.json` i folder `node_modules`.
    
### Uruchomienie

Aby **uruchomić** aplikację, należy:

1. Uruchomić **bazę danych** aplikacji (czytaj plik [docker.txt](docker.txt)).

2. Otworzyć terminal w katalogu aplikacji (`` Ctrl + ` ``) oraz wpisać komendę uruchomieniową:

    ```cmd
    npm start
    ```

    Wtedy w terminalu wyświetli się link do strony aplikacji:

    ```cmd
    http://localhost:3000
    ```

    W tym momencie można będzie najechać na link, nacisnąć `Follow link` lub nacisnąć kombinację ` Ctrl + *click* `, oraz korzystać w pełni z aplikacji.

    Dla **zatrzymania** aplikacji należy przy konsoli nacisnąć kombinację `Ctrl + C`. 

    **Uwaga!** *W przypadku korzystania z* `cmd` *dla uruchomienia aplikacji należy zatwierdzić zatrzymanie aplikacji wprowadzając do konsoli literę* `Y` *lub* `y` *(case-insensitive).*

## Lista endpoint-ów aplikacji

### Strony ogólne

| Metoda | Endpoint | Opis |
|--------|----------|------|
|  GET   | `/`      | Strona główna |
|  GET   | `/:userSlug` | Strona główna użytkownika |

### Rejestracja, logowanie oraz autoryzacja użytkownika

| Metoda | Endpoint | Opis |
|--------|----------|------|
|  GET   | `/addUser` | Formularz rejestracji nowego konta użytkownika |
|  POST  | `/:userSlug` | Zarządzanie dodawaniem nowego konta użytkownika |
|  GET   | `/login` | Formularz logowania się użytkownika na już istniejące konto |
|  POST  | `/login` | Zarządzanie logowaniem się użytkownika na konto |

### Zarządzanie danymi konta użytkownika

| Metoda | Endpoint | Opis |
|--------|----------|------|
|  GET   | `/:userSlug/edit` | Formularz edytowania danych konta użytkownika |
|  POST  | `/:userSlug/edit` | Zarządzanie edytowaniem danych konta użytkownika |
|  GET   | `/:userSlug/delete` | Zarządzanie usuwaniem konta użytkownika |

### Zarządzanie danymi stron konta użytkownika

| Metoda | Endpoint | Opis |
|--------|----------|------|
|  GET   | `/:userSlug/addNewPage` | Formularz dodawania zawartości strony internetowej |
|  POST  | `/:userSlug/addNewPage` | Zarządzanie dodawaniem nowej strony internetowej |
|  GET   | `/:userSlug/:pageSlug/edit` | Formularz edytowania już istniejącej strony internetowej |
|  POST  | `/:userSlug/:pageSlug/edit` | Zarządzanie edytowaniem już istniejącej strony internetowej |
|  GET   | `/:userSlug/:pageSlug/delete` | Zarządzanie usuwaniem strony internetowej |

## Technologie

- **Node.js** – umożliwia uruchamianie JavaScript po stronie serwera
- **Express** – prosty framework do obsługi routingu i middleware
- **MongoDB** – baza danych NoSQL przechowująca użytkowników i strony
- **EJS** – szablony HTML do dynamicznego generowania stron

## Autor

**Andrii Lekhkun**

## Licencja

Aplikacja udostępniona na licencji [MIT](LICENSE)