Planet Image Explorer - README

Project Description
Ang Planet Image Explorer ay isang web application na gumagamit ng NASA Image Library API para maghanap at mag-display ng mga larawan ng planets, galaxies, asteroids, at iba pang space objects. Mayroon din itong NASA Gallery Highlight na nagpapakita ng random featured NASA image kasama ang title, date, at description nito.

API Used
NASA Image Library API
Endpoint:
https://images-api.nasa.gov/search

Main Functions

1. fetchApodToday()
- Kumukuha ng random NASA image mula sa NASA Image Library.
- Ipinapakita ang image, title, date, at description.

2. searchNasaDatabase(keyword)
- Naghahanap ng images gamit ang NASA API.
- Nagdi-display ng hanggang 24 image results.

3. runSearchProcess()
- Kinukuha ang input ng user sa search bar.
- Pinapasa ang search keyword sa searchNasaDatabase().

4. Category Filters
- Mars
- Moon
- Sun
- Saturn
- Show All

5. Modal Viewer
- Full Image
- Title
- NASA ID
- Date Captured
- Description

How to Run the Project

Step 1: I-save ang index.html, style.css, at app.js.
Step 2: Ilagay ang lahat ng files sa iisang folder.
Step 3: Buksan ang index.html gamit ang browser.
Step 4: Hintaying mag-load ang NASA Gallery Highlight at gallery.
Step 5: Mag-search ng keywords tulad ng Mars, Jupiter, Venus, Galaxy, Asteroid, Universe, at Space.

Challenges Encountered
- Pagkuha ng tamang image results mula sa NASA API.
- Pag-filter ng planetary categories.
- Pagpapakita ng image details sa modal window.
- Responsive at user-friendly design.


