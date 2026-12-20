# Overhead
**Team:** Mustafa Husain, Rijool Bajaj

**Live Site:** https://inst377-final-project-mhrb.vercel.app/

## Description
Residents near airports cannot tell where planes flying *overhead* the most, and the busiest hours for air traffic. We are targetting residential communties near airports. We use a live map of flights and APIs to input data into charts for busiest hours.

## Target Browsers
We are primarily focused on computer browsers like Chrome and Brave.

## Developer Manual
See [Developer Manual](#developer-manual) below.

---

# Developer Manual

*Audience: future developers taking over this system.*

## 1. Overview and architecture
Overhead is a Node.js + Express web application. The static pages are in `/public`. The browser does not call external APIS; the requests go through an Express endpoint. The Express endpoint communicates with external APIs & Supabase. They both return data in the JSON format. The app is deployed on Vercel.

## 2. Installation
1. Clone the repo: `git clone [repo url]`
2. Install dependencies (ENSURE NPM IS INSTALLED): `npm install`
3. Create a `.env` file in your project folder:
```
SUPABASE_URL=your-project-url
SUPABASE_KEY=your-secret-api-key
```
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
);
grant select, insert, update, delete on public.snapshots to service_role; --MUST run this to allow access
```
5. Connect GitHub repository to Vercel.
6. Add both URL and KEY into Vercel when deploying as it does not have access to your `.env` file.

**Libraries used:** 
- Server: Express, body-parser, dotenv, @supabase/supabse-js, nodemon
- Front end: Leaflet 1.9.4 for the map, Chart.js for charts.

## 3. Running the application
- Local: run `npm start`, then open `http://localhost:3000`.
- Server: push to the connected GitHub branch. Vercel will automatically deploy.

## 4. Tests

## 5. Server API

| Method | Path | Description | Paramters | Resonse
|-|-|-|-|-|
| GET | /planes | Retrieve data of planes over a point within a radius. | Lat, long, radius | JSON with `ac` array of aircraft. 400 -> bad input. 500 -> external api failed. |
| GET | /zip | Retrieve data of inputted zip code's location. | Lat, long | JSON array with place name, long, lat, state, state abbreviation. 400 -> inputted zip code error. 500 -> external API error. |
| GET | /snapshots | Retrieve saved snapshots from Supabase. Up to 100 rows, newest first. | N/A | JSON array of aircraft information. |
| POST | /snapshots |  Post snapshot to Supabase. | JSON body that contains: lat, lon, radius, aircraftCount (required); locLabel, avgAltitude, airlineCount (optional). | The row saved. 400 -> invalid input. 500 -> external database error. |

## 6. Known bugs
-N/A

## 7. Roadmap
- Automatic refresh of map.
- Automatic saving snapshot in busy airspaces.