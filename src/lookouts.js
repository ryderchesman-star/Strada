import {stageAt,sections} from './route.js'

// Each station gives the driver a short approach to the subject. World
// distance is always metres, including when the HUD displays miles.
export const lookouts=[
  [2226,'Lakeside village','Follow the waterfront past the bell tower and stone houses.'],
  [2984,'Island fortress','Look left across the water from the viaduct to Rocca dell’Airone.'],
  [4068,'Forest falls','The cascade drops into the creek on the right, beyond the timber rail.'],
  [8180,'Borgo San Luca square','Pass the church and fountain in the old centre of Borgo San Luca.'],
  [8708,'Lakeside boatyard','Look toward the boats and the vaulted stone boatyard on the left.'],
  [14068,'High viaduct','Drive out of the trees onto the long crossing above Val di Rocca.'],
  [17168,'Gondola line','Watch the cabins cross above the snowy pass.'],
  [18160,'Observatory','Look left at the moving telescope inside the zinc dome.'],
  [20813,'Sunset crossing','Follow the high valley road beneath the pale limestone towers.'],
  [23910,'Belvedere Stella','Roll into the final bend beside the summit belvedere above the lake basin.']
].map(([d,name,description])=>({d,name,description,section:sections[stageAt(d)].name}))
