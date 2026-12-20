# Overhead
**Team:** Mustafa Husain, Rijool Bajaj

**Live Site:** https://inst377-final-project-mhrb.vercel.app/

## Description
Residents near airports cannot tell where planes flying *overhead* the most, and the busiest hours for air traffic. We are targetting residential communties near airports. We use a live map of flights and APIs to input data into charts for busiest hours.

## Target Browsers
We are primarily focused on computer browsers like Chrome and Brave.

## Developer Manual
See [Developer Manual](#developer-manual) below, and the supporting files in the [`docs/`](docs/) folder.

---

# Developer Manual

*Audience: future developers taking over this system.*

## 1. Overview and architecture


## 2. Installation
1. Clone the repo: `git clone [repo url]`
2. Install dependencies: `npm install`

4. Setup Supabse table: 
```sql
create table snapshots (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  location_label text,
  lat double precision not null,
  lon double precision not null,
  radius_nm integer not null,
  aircraft_count integer not null,
  avg_altitude integer,
  airlines jsonb
);`

**Libraries used:** [list each dependency and what it's for, including the front-end libraries Leaflet and Chart.js and how they're loaded.]

## 3. Running the application


## 4. Tests

## 5. Server API

| Method | Path | Description | Paramters | Resonse
|-|-|-|-|-|
| GET | /planes | Retrieve data of planes over a point within a radius. | Lat, long, radius | JSON with `ac` array of aircraft. 400 -> bad input. 500 -> external api failed. |
| GET | /zip | Retrieve data of inputted zip code's location. | Lat, long | JSON array with place name, long, lat, state, state abbreviation. 400 -> inputted zip code error. 500 -> external API error. |

## 6. Known bugs

## 7. Roadmap

