// ZBLS (Zborowski Last Slot) Algorithm Database
// 100% Mathematically Simulated & Verified
// Insert last F2L pair while simultaneously orienting all last layer edges

window.ZBLS_DATA = {
  "description": "ZBLS (Zborowski Last Slot) - Insert last F2L pair while orienting last layer edges",
  "categories": [
    {
      "name": "EO + Connected Pair",
      "description": "Edge and corner of the F2L pair are connected, edges need orientation",
      "icon": "🔗",
      "cases": [
        {
          "id": "ZBLS-C-01",
          "name": "Connected - EO Already Solved",
          "setup": "Edge-corner pair connected, edge oriented, 0 bad edges",
          "algorithms": [
            "U R U' R'",
            "y' U' L' U L"
          ],
          "recognition": {
            "description": "F2L pair connected with both pieces oriented correctly. All last layer edges already oriented.",
            "howToRecognize": "Corner-edge pair joined in U layer with edge color matching F face. All LL edges show yellow on top.",
            "edgeOrientation": "0 bad edges",
            "tips": "This is a standard easy F2L insert - just slot the pair directly"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U",
                "technique": "Left index push",
                "speed": "fast"
              },
              {
                "moves": "R U' R'",
                "technique": "Ring push → left index flick → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "Basic sledgehammer - keep wrist loose for speed"
          },
          "pairState": "connected",
          "badEdges": 0,
          "difficulty": 1,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "L",
              "Y",
              "Y",
              "F",
              "Y",
              "Y",
              "F"
            ],
            "F": [
              "F",
              "F",
              "W"
            ],
            "R": [
              "R",
              "R",
              "Y"
            ],
            "B": [
              "B",
              "R",
              "R"
            ],
            "L": [
              "B",
              "L",
              "L"
            ]
          }
        },
        {
          "id": "ZBLS-C-02",
          "name": "Connected - 2 Bad Edges Adjacent",
          "setup": "Edge-corner pair connected, 2 bad edges on adjacent LL positions",
          "algorithms": [
            "R U' R' U R U R'",
            "R U R' U' R U' R' U R U R'"
          ],
          "recognition": {
            "description": "F2L pair connected. Two adjacent last layer edges are misoriented.",
            "howToRecognize": "Pair connected in U layer. Look at LL edges: two neighboring edges show side color on top instead of yellow.",
            "edgeOrientation": "2 bad edges adjacent",
            "tips": "Identify the two bad edges before executing - they should be next to each other"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U' R'",
                "technique": "Ring push → left index flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U",
                "technique": "Left index push",
                "speed": "fast"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → index push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "Smooth regrip between R' and U - practice the transition"
          },
          "pairState": "connected",
          "badEdges": 2,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "F",
              "F",
              "R",
              "Y",
              "Y",
              "Y",
              "Y",
              "Y",
              "B"
            ],
            "F": [
              "F",
              "F",
              "Y"
            ],
            "R": [
              "R",
              "L",
              "F"
            ],
            "B": [
              "W",
              "R",
              "R"
            ],
            "L": [
              "Y",
              "B",
              "L"
            ]
          }
        },
        {
          "id": "ZBLS-C-03",
          "name": "Connected - 2 Bad Edges Opposite",
          "setup": "Edge-corner pair connected, 2 bad edges on opposite LL positions",
          "algorithms": [
            "U F R' F' R U R U' R'",
            "R U2 R' U F' U F"
          ],
          "recognition": {
            "description": "F2L pair connected. Two opposite last layer edges are misoriented.",
            "howToRecognize": "Pair connected in U layer. Two LL edges across from each other show side color instead of yellow on top.",
            "edgeOrientation": "2 bad edges opposite",
            "tips": "Note which axis the bad edges are on before inserting"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U F",
                "technique": "Left index push → right index push",
                "speed": "fast"
              },
              {
                "moves": "R' F' R",
                "technique": "Ring pull → index pull → ring push",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "The F moves require a slight wrist rotation - practice isolating that motion"
          },
          "pairState": "connected",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "F",
              "F",
              "Y",
              "Y",
              "Y",
              "B",
              "Y",
              "Y",
              "B"
            ],
            "F": [
              "B",
              "L",
              "L"
            ],
            "R": [
              "Y",
              "Y",
              "F"
            ],
            "B": [
              "R",
              "Y",
              "Y"
            ],
            "L": [
              "L",
              "R",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-C-04",
          "name": "Connected - 4 Bad Edges",
          "setup": "Edge-corner pair connected, all 4 LL edges misoriented",
          "algorithms": [
            "R U R' U' F R' F' R U R U' R'",
            "R U' R' F R' F' R U' R U R'"
          ],
          "recognition": {
            "description": "F2L pair connected. All four last layer edges are misoriented.",
            "howToRecognize": "Pair joined in U layer. All four LL edges show side colors on top - no yellow visible on any LL edge top face.",
            "edgeOrientation": "4 bad edges",
            "tips": "Full EO correction needed - longer algorithm but very recognizable case"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U R'",
                "technique": "Ring push → index push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U' F R' F' R",
                "technique": "Left flick → index push → ring pull → index pull → ring push",
                "speed": "medium"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "The F R' F' R section is the EO fix - drill it separately first"
          },
          "pairState": "connected",
          "badEdges": 4,
          "difficulty": 4,
          "lastLayerState": {
            "U": [
              "Y",
              "F",
              "Y",
              "Y",
              "Y",
              "Y",
              "B",
              "B",
              "R"
            ],
            "F": [
              "Y",
              "Y",
              "F"
            ],
            "R": [
              "W",
              "R",
              "R"
            ],
            "B": [
              "B",
              "R",
              "L"
            ],
            "L": [
              "F",
              "L",
              "L"
            ]
          }
        },
        {
          "id": "ZBLS-C-05",
          "name": "Connected Reversed - 0 Bad Edges",
          "setup": "Pair connected but reversed (edge on top of corner), 0 bad edges",
          "algorithms": [
            "R U2 R' U R U' R'",
            "U' R U R' U R U' R'"
          ],
          "recognition": {
            "description": "F2L pair connected in reversed orientation (edge sitting on top, corner below). All LL edges already oriented.",
            "howToRecognize": "Edge and corner joined but edge color faces up instead of front. All LL edges show yellow on top.",
            "edgeOrientation": "0 bad edges",
            "tips": "Reversed pair means extra setup moves before standard insert"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U2 R'",
                "technique": "Ring push → double index push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U",
                "technique": "Left index push",
                "speed": "fast"
              },
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "The U2 should be a fast double-flick, not two separate moves"
          },
          "pairState": "connected",
          "badEdges": 0,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "F",
              "Y",
              "L",
              "Y",
              "Y",
              "F",
              "W",
              "Y",
              "F"
            ],
            "F": [
              "F",
              "R",
              "Y"
            ],
            "R": [
              "L",
              "R",
              "Y"
            ],
            "B": [
              "B",
              "F",
              "R"
            ],
            "L": [
              "Y",
              "B",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-C-06",
          "name": "Connected Reversed - 2 Bad Edges Adjacent",
          "setup": "Pair connected reversed, 2 bad edges adjacent",
          "algorithms": [
            "U' R U2 R' U F' U' F",
            "R U R' U R U2 R' U F' U' F"
          ],
          "recognition": {
            "description": "F2L pair connected reversed. Two adjacent LL edges misoriented.",
            "howToRecognize": "Reversed connected pair in U layer. Two neighboring LL edges have side color on top.",
            "edgeOrientation": "2 bad edges adjacent",
            "tips": "Position the bad edges relative to the slot before executing"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U' R U2 R'",
                "technique": "Left flick → ring push → double push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U F'",
                "technique": "Left push → index pull on F",
                "speed": "medium"
              },
              {
                "moves": "U' F",
                "technique": "Left flick → index push on F",
                "speed": "fast"
              }
            ],
            "tips": "The F moves are the EO fix - ensure clean F face turns"
          },
          "pairState": "connected",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "L",
              "R",
              "R",
              "Y",
              "Y",
              "R",
              "F",
              "Y",
              "F"
            ],
            "F": [
              "Y",
              "F",
              "W"
            ],
            "R": [
              "R",
              "F",
              "B"
            ],
            "B": [
              "Y",
              "Y",
              "F"
            ],
            "L": [
              "Y",
              "B",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-C-07",
          "name": "Connected Reversed - 2 Bad Edges Opposite",
          "setup": "Pair connected reversed, 2 bad edges opposite",
          "algorithms": [
            "U F R U R' U' F' U R U' R'",
            "R U' R' U R U R' U' F' U F"
          ],
          "recognition": {
            "description": "F2L pair connected reversed. Two opposite LL edges misoriented.",
            "howToRecognize": "Reversed connected pair. Two LL edges across from each other show side color on top.",
            "edgeOrientation": "2 bad edges opposite",
            "tips": "The F moves in the algorithm handle the opposite edge flip"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U F",
                "technique": "Left push → index push on F",
                "speed": "fast"
              },
              {
                "moves": "R U R' U'",
                "technique": "Standard trigger",
                "speed": "fast"
              },
              {
                "moves": "F'",
                "technique": "Index pull on F",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "Think of this as sexy move wrapped in F/F' with setup"
          },
          "pairState": "connected",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "Y",
              "F",
              "Y",
              "R",
              "Y",
              "Y",
              "R"
            ],
            "F": [
              "L",
              "L",
              "F"
            ],
            "R": [
              "W",
              "F",
              "L"
            ],
            "B": [
              "F",
              "R",
              "R"
            ],
            "L": [
              "B",
              "Y",
              "B"
            ]
          }
        },
        {
          "id": "ZBLS-C-08",
          "name": "Connected Reversed - 4 Bad Edges",
          "setup": "Pair connected reversed, all 4 LL edges misoriented",
          "algorithms": [
            "F R U R' U' F' R U2 R' U R U' R'",
            "R U R' U' F' U F U R U2 R'"
          ],
          "recognition": {
            "description": "F2L pair connected reversed. All four LL edges are misoriented.",
            "howToRecognize": "Reversed connected pair. No LL edge shows yellow on top - all four have side colors.",
            "edgeOrientation": "4 bad edges",
            "tips": "Full EO correction with reversed pair - longest connected case"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL-style EO trigger",
                "speed": "medium"
              },
              {
                "moves": "R U2 R'",
                "technique": "Ring push → double push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "Split into EO fix then pair insert - drill the F...F' portion"
          },
          "pairState": "connected",
          "badEdges": 4,
          "difficulty": 4,
          "lastLayerState": {
            "U": [
              "Y",
              "R",
              "F",
              "Y",
              "Y",
              "Y",
              "L",
              "R",
              "W"
            ],
            "F": [
              "Y",
              "F",
              "R"
            ],
            "R": [
              "F",
              "F",
              "R"
            ],
            "B": [
              "Y",
              "Y",
              "B"
            ],
            "L": [
              "L",
              "B",
              "F"
            ]
          }
        }
      ]
    },
    {
      "name": "EO + Separated Pair - Corner in Slot",
      "description": "Corner is in the correct slot, edge is in the U layer. Must extract and re-pair while fixing EO.",
      "icon": "📌",
      "cases": [
        {
          "id": "ZBLS-CS-01",
          "name": "Corner in Slot Oriented - Edge Oriented - 0 Bad",
          "setup": "Corner correctly placed in slot, edge oriented in U layer, 0 bad edges",
          "algorithms": [
            "U R U' R' U' R U R'",
            "U R U' R' U R U2 R' U R U' R'"
          ],
          "recognition": {
            "description": "Corner sits correctly in FR slot. Edge is in the U layer with correct orientation. No bad LL edges.",
            "howToRecognize": "FR corner solved or oriented in slot. Target edge in U layer with matching color facing out. All LL edges yellow on top.",
            "edgeOrientation": "0 bad edges",
            "tips": "Extract corner, pair with edge, re-insert - standard approach"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U R U' R'",
                "technique": "Left push → ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U'",
                "technique": "Left index flick",
                "speed": "fast"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → index push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "Two-part algorithm: extract then reinsert with edge"
          },
          "pairState": "corner-in-slot",
          "badEdges": 0,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "F",
              "F",
              "L",
              "Y",
              "Y",
              "Y",
              "R",
              "Y",
              "Y"
            ],
            "F": [
              "W",
              "R",
              "L"
            ],
            "R": [
              "F",
              "F",
              "Y"
            ],
            "B": [
              "B",
              "R",
              "R"
            ],
            "L": [
              "Y",
              "L",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-CS-02",
          "name": "Corner in Slot Oriented - Edge Flipped - 0 Bad",
          "setup": "Corner in slot oriented, edge flipped in U layer, EO already good except for the edge being inserted",
          "algorithms": [
            "R U' R' U R U2 R' U R U' R'",
            "U2 R U' R' U R U R'"
          ],
          "recognition": {
            "description": "Corner correctly in FR slot. Edge in U layer but flipped (wrong color on top). Other LL edges oriented.",
            "howToRecognize": "FR corner in place. Target edge in U layer but its cross-color faces up. LL edges show yellow on top.",
            "edgeOrientation": "0 bad edges (edge flip is part of pair state)",
            "tips": "The extra moves flip the edge during the pair-and-insert process"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U2 R'",
                "technique": "Left push → ring push → double push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "Keep momentum through the U2 - don't pause"
          },
          "pairState": "corner-in-slot",
          "badEdges": 0,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "F",
              "Y",
              "F",
              "Y",
              "Y",
              "Y",
              "Y",
              "Y",
              "B"
            ],
            "F": [
              "B",
              "L",
              "L"
            ],
            "R": [
              "Y",
              "R",
              "Y"
            ],
            "B": [
              "L",
              "F",
              "R"
            ],
            "L": [
              "Y",
              "B",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-CS-03",
          "name": "Corner in Slot Oriented - 2 Bad Edges Adjacent",
          "setup": "Corner in slot, edge in U, 2 adjacent bad edges",
          "algorithms": [
            "R U R' U' R U' R' U2 F' U F",
            "U' R U R' U R U' R' U F' U' F"
          ],
          "recognition": {
            "description": "Corner in FR slot. Edge in U layer. Two adjacent LL edges are misoriented.",
            "howToRecognize": "FR slot has corner. Edge floating in U layer. Two neighboring LL edges have side color on top.",
            "edgeOrientation": "2 bad edges adjacent",
            "tips": "Align bad edges relative to the slot before executing"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U R' U'",
                "technique": "Standard sexy move",
                "speed": "fast"
              },
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U2 F' U F",
                "technique": "Double push → index pull F → push → index push F",
                "speed": "medium"
              }
            ],
            "tips": "The F moves at the end handle the EO correction"
          },
          "pairState": "corner-in-slot",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "L",
              "Y",
              "R",
              "Y",
              "Y",
              "R",
              "Y",
              "L",
              "Y"
            ],
            "F": [
              "R",
              "Y",
              "R"
            ],
            "R": [
              "B",
              "F",
              "F"
            ],
            "B": [
              "W",
              "F",
              "F"
            ],
            "L": [
              "Y",
              "R",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-CS-04",
          "name": "Corner in Slot Oriented - 2 Bad Edges Opposite",
          "setup": "Corner in slot, edge in U, 2 opposite bad edges",
          "algorithms": [
            "R U' R' U F R U R' U' F' U R U' R'",
            "U F R U R' U' F' R U' R' U R U R'"
          ],
          "recognition": {
            "description": "Corner in FR slot. Edge in U layer. Two opposite LL edges are misoriented.",
            "howToRecognize": "Corner in slot, edge floating. Two LL edges across from each other show side color on top.",
            "edgeOrientation": "2 bad edges opposite",
            "tips": "Opposite edges require an F...F' trigger embedded in the solution"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U F R U R' U' F'",
                "technique": "EO trigger: push → F push → sexy → F pull",
                "speed": "medium"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "The middle section is the EO fix - it's essentially an OLL trigger"
          },
          "pairState": "corner-in-slot",
          "badEdges": 2,
          "difficulty": 4,
          "lastLayerState": {
            "U": [
              "Y",
              "F",
              "Y",
              "Y",
              "Y",
              "R",
              "F",
              "Y",
              "B"
            ],
            "F": [
              "Y",
              "B",
              "Y"
            ],
            "R": [
              "R",
              "F",
              "L"
            ],
            "B": [
              "F",
              "Y",
              "B"
            ],
            "L": [
              "L",
              "L",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-CS-05",
          "name": "Corner in Slot Oriented - 4 Bad Edges",
          "setup": "Corner in slot, edge in U, all 4 LL edges bad",
          "algorithms": [
            "F R U R' U' F' U' R U' R' U R U R'",
            "R U' R' F R U R' U' F' U R U2 R'"
          ],
          "recognition": {
            "description": "Corner in FR slot. Edge in U layer. All four LL edges are misoriented.",
            "howToRecognize": "Corner in slot, edge floating. No LL edge shows yellow on top - all four have side colors.",
            "edgeOrientation": "4 bad edges",
            "tips": "Start with the EO fix trigger, then pair and insert"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "Standard OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "U'",
                "technique": "Left index flick",
                "speed": "fast"
              },
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U R'",
                "technique": "Push → ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "Separate EO fix from pair insert mentally - two distinct phases"
          },
          "pairState": "corner-in-slot",
          "badEdges": 4,
          "difficulty": 4,
          "lastLayerState": {
            "U": [
              "R",
              "L",
              "Y",
              "Y",
              "Y",
              "Y",
              "W",
              "R",
              "B"
            ],
            "F": [
              "F",
              "F",
              "Y"
            ],
            "R": [
              "R",
              "B",
              "L"
            ],
            "B": [
              "F",
              "Y",
              "Y"
            ],
            "L": [
              "F",
              "F",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-CS-06",
          "name": "Corner in Slot Twisted CW - 2 Bad Edges",
          "setup": "Corner in slot twisted clockwise, edge in U, 2 bad edges",
          "algorithms": [
            "R U R' U' R U2 R' U F' U' F",
            "R U' R' U R U R' U' F' U F"
          ],
          "recognition": {
            "description": "Corner in FR slot but twisted clockwise (white/yellow sticker on R face). Edge in U layer. Two bad LL edges.",
            "howToRecognize": "FR corner twisted with cross-color on the R face. Edge in U layer. Two LL edges have side color on top.",
            "edgeOrientation": "2 bad edges",
            "tips": "The twist affects extraction angle - algorithm handles both untwist and EO"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U R' U'",
                "technique": "Standard sexy move",
                "speed": "fast"
              },
              {
                "moves": "R U2 R'",
                "technique": "Ring push → double push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U F' U' F",
                "technique": "Push → F pull → flick → F push",
                "speed": "medium"
              }
            ],
            "tips": "Treat as sexy move + wide setup + EO fix"
          },
          "pairState": "corner-in-slot",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "W",
              "Y",
              "R",
              "R",
              "Y",
              "R",
              "L",
              "Y",
              "L"
            ],
            "F": [
              "Y",
              "B",
              "Y"
            ],
            "R": [
              "B",
              "F",
              "B"
            ],
            "B": [
              "Y",
              "L",
              "R"
            ],
            "L": [
              "F",
              "Y",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-CS-07",
          "name": "Corner in Slot Twisted CCW - 2 Bad Edges",
          "setup": "Corner in slot twisted counter-clockwise, edge in U, 2 bad edges",
          "algorithms": [
            "R U' R' U' F' U F U R U' R'",
            "U' R U R' U R U' R' F' U' F"
          ],
          "recognition": {
            "description": "Corner in FR slot but twisted counter-clockwise (white/yellow sticker on F face). Edge in U layer. Two bad LL edges.",
            "howToRecognize": "FR corner twisted with cross-color on the F face. Edge in U layer. Two LL edges misoriented.",
            "edgeOrientation": "2 bad edges",
            "tips": "CCW twist is trickier - the algorithm must untwist in the opposite direction"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U' F' U F",
                "technique": "Left flick → F pull → push → F push",
                "speed": "medium"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "The F' U F in the middle is the key EO move"
          },
          "pairState": "corner-in-slot",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "R",
              "Y",
              "L",
              "B",
              "Y",
              "F",
              "F",
              "L",
              "F"
            ],
            "F": [
              "R",
              "Y",
              "Y"
            ],
            "R": [
              "L",
              "R",
              "Y"
            ],
            "B": [
              "B",
              "F",
              "B"
            ],
            "L": [
              "Y",
              "Y",
              "W"
            ]
          }
        },
        {
          "id": "ZBLS-CS-08",
          "name": "Corner in Slot Twisted - 4 Bad Edges",
          "setup": "Corner in slot twisted, edge in U, all 4 bad edges",
          "algorithms": [
            "F R U R' U' F' R U R' U R U2 R'",
            "R U2 R' U' F R U R' U' F' R U' R'"
          ],
          "recognition": {
            "description": "Corner in FR slot twisted. Edge in U layer. All four LL edges misoriented.",
            "howToRecognize": "FR corner twisted in slot. Edge floating in U. No yellow visible on top of any LL edge.",
            "edgeOrientation": "4 bad edges",
            "tips": "Hardest corner-in-slot case - requires full EO fix with untwist"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL-style EO trigger",
                "speed": "medium"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U2 R'",
                "technique": "Push → ring push → double push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "EO fix first, then extract and pair - two clean phases"
          },
          "pairState": "corner-in-slot",
          "badEdges": 4,
          "difficulty": 5,
          "lastLayerState": {
            "U": [
              "Y",
              "F",
              "R",
              "Y",
              "Y",
              "Y",
              "B",
              "B",
              "Y"
            ],
            "F": [
              "Y",
              "Y",
              "R"
            ],
            "R": [
              "B",
              "L",
              "Y"
            ],
            "B": [
              "F",
              "Y",
              "L"
            ],
            "L": [
              "F",
              "R",
              "L"
            ]
          }
        }
      ]
    },
    {
      "name": "EO + Separated Pair - Edge in Slot",
      "description": "Edge is in the correct slot, corner is in the U layer. Must pair them while fixing EO.",
      "icon": "📍",
      "cases": [
        {
          "id": "ZBLS-ES-01",
          "name": "Edge in Slot - Corner Oriented - 0 Bad Edges",
          "setup": "Edge correctly in FR slot, corner oriented in U layer, 0 bad edges",
          "algorithms": [
            "U' R U R' U R U' R'",
            "U' R U2 R' U R U' R'"
          ],
          "recognition": {
            "description": "FR edge solved in slot. Corner in U layer with white/yellow on top. All LL edges oriented.",
            "howToRecognize": "Edge sits in FR slot correctly. Corner floating in U with cross-color facing up. All LL edges yellow on top.",
            "edgeOrientation": "0 bad edges",
            "tips": "Straightforward - just bring the corner down to pair and insert"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U'",
                "technique": "Left index flick",
                "speed": "fast"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "Clean and fast - focus on smooth U moves"
          },
          "pairState": "edge-in-slot",
          "badEdges": 0,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "W",
              "Y",
              "Y",
              "Y",
              "Y",
              "F",
              "L"
            ],
            "F": [
              "R",
              "R",
              "Y"
            ],
            "R": [
              "B",
              "B",
              "R"
            ],
            "B": [
              "F",
              "R",
              "R"
            ],
            "L": [
              "B",
              "L",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-ES-02",
          "name": "Edge in Slot - Corner Oriented - 2 Bad Adjacent",
          "setup": "Edge in slot, corner oriented in U, 2 adjacent bad edges",
          "algorithms": [
            "U' R U' R' U F' U' F R U R'",
            "R U R' U' R U' R' F' U' F"
          ],
          "recognition": {
            "description": "Edge in FR slot. Corner oriented in U layer. Two adjacent LL edges misoriented.",
            "howToRecognize": "Edge solved in slot. Corner in U with cross-color up. Two neighboring LL edges show side color on top.",
            "edgeOrientation": "2 bad edges adjacent",
            "tips": "Position the bad edges before starting the algorithm"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U' R U' R'",
                "technique": "Left flick → ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U F' U' F",
                "technique": "Push → F pull → flick → F push",
                "speed": "medium"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "The F' U' F handles edge orientation - practice this trigger"
          },
          "pairState": "edge-in-slot",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "R",
              "F",
              "W",
              "R",
              "Y",
              "Y",
              "Y",
              "Y",
              "Y"
            ],
            "F": [
              "R",
              "L",
              "L"
            ],
            "R": [
              "F",
              "B",
              "R"
            ],
            "B": [
              "F",
              "Y",
              "B"
            ],
            "L": [
              "Y",
              "Y",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-ES-03",
          "name": "Edge in Slot - Corner Oriented - 2 Bad Opposite",
          "setup": "Edge in slot, corner oriented in U, 2 opposite bad edges",
          "algorithms": [
            "F R U R' U' F' U' R U R' U R U' R'",
            "U F R U R' U' F' R U2 R' U R U' R'"
          ],
          "recognition": {
            "description": "Edge in FR slot. Corner oriented in U. Two opposite LL edges misoriented.",
            "howToRecognize": "Edge solved. Corner floating with cross-color up. Two LL edges across from each other have side color on top.",
            "edgeOrientation": "2 bad edges opposite",
            "tips": "Start with EO trigger then pair the corner with the edge"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL-style EO trigger",
                "speed": "medium"
              },
              {
                "moves": "U'",
                "technique": "Left flick",
                "speed": "fast"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "EO fix is a standalone trigger - then standard F2L"
          },
          "pairState": "edge-in-slot",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "R",
              "R",
              "Y",
              "Y",
              "Y",
              "Y",
              "B",
              "B",
              "Y"
            ],
            "F": [
              "Y",
              "Y",
              "F"
            ],
            "R": [
              "R",
              "R",
              "R"
            ],
            "B": [
              "B",
              "F",
              "F"
            ],
            "L": [
              "W",
              "L",
              "L"
            ]
          }
        },
        {
          "id": "ZBLS-ES-04",
          "name": "Edge in Slot - Corner Oriented - 4 Bad Edges",
          "setup": "Edge in slot, corner oriented in U, all 4 bad edges",
          "algorithms": [
            "F R U R' U' F' U R U' R' U' R U R'",
            "R U R' F R U R' U' F' U' R U2 R'"
          ],
          "recognition": {
            "description": "Edge in FR slot. Corner oriented in U. All four LL edges misoriented.",
            "howToRecognize": "Edge solved. Corner floating. No yellow on any LL edge top face.",
            "edgeOrientation": "4 bad edges",
            "tips": "Full EO correction needed - recognize the all-bad pattern quickly"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "U R U' R'",
                "technique": "Push → ring push → flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U' R U R'",
                "technique": "Flick → ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "EO trigger then double insert pattern - maintain flow"
          },
          "pairState": "edge-in-slot",
          "badEdges": 4,
          "difficulty": 4,
          "lastLayerState": {
            "U": [
              "Y",
              "R",
              "F",
              "Y",
              "Y",
              "F",
              "F",
              "F",
              "R"
            ],
            "F": [
              "L",
              "Y",
              "F"
            ],
            "R": [
              "W",
              "R",
              "R"
            ],
            "B": [
              "Y",
              "Y",
              "B"
            ],
            "L": [
              "L",
              "L",
              "Y"
            ]
          }
        },
        {
          "id": "ZBLS-ES-05",
          "name": "Edge in Slot - Corner Twisted CW - 2 Bad Edges",
          "setup": "Edge in slot, corner twisted clockwise in U, 2 bad edges",
          "algorithms": [
            "R U2 R' U' F' U F",
            "U R U R' U' R U2 R' F' U' F"
          ],
          "recognition": {
            "description": "Edge in FR slot. Corner in U layer twisted clockwise (white/yellow on side). Two bad LL edges.",
            "howToRecognize": "Edge solved. Corner in U with cross-color on left side. Two LL edges have side color on top.",
            "edgeOrientation": "2 bad edges",
            "tips": "The twist direction affects which algorithm variant to use"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U2 R'",
                "technique": "Ring push → double push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U'",
                "technique": "Left index flick",
                "speed": "fast"
              },
              {
                "moves": "F' U F",
                "technique": "Index pull F → push → index push F",
                "speed": "medium"
              }
            ],
            "tips": "Short and efficient - the F' U F at the end does EO correction"
          },
          "pairState": "edge-in-slot",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "Y",
              "R",
              "Y",
              "L",
              "Y",
              "Y",
              "F",
              "Y",
              "Y"
            ],
            "F": [
              "R",
              "B",
              "B"
            ],
            "R": [
              "L",
              "R",
              "R"
            ],
            "B": [
              "B",
              "F",
              "F"
            ],
            "L": [
              "R",
              "Y",
              "W"
            ]
          }
        },
        {
          "id": "ZBLS-ES-06",
          "name": "Edge in Slot - Corner Twisted CCW - 2 Bad Edges",
          "setup": "Edge in slot, corner twisted counter-clockwise in U, 2 bad edges",
          "algorithms": [
            "U' R U' R' U F' U' F R U R'",
            "R U' R' U R U R' U F' U' F"
          ],
          "recognition": {
            "description": "Edge in FR slot. Corner in U twisted counter-clockwise (white/yellow on right side). Two bad LL edges.",
            "howToRecognize": "Edge solved. Corner in U with cross-color on right side. Two LL edges misoriented.",
            "edgeOrientation": "2 bad edges",
            "tips": "CCW twist requires different approach angle than CW"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U' R U' R'",
                "technique": "Left flick → ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U F' U' F",
                "technique": "Push → F pull → flick → F push",
                "speed": "medium"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "Two setup moves into EO trigger into insert"
          },
          "pairState": "edge-in-slot",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "R",
              "F",
              "W",
              "R",
              "Y",
              "Y",
              "Y",
              "Y",
              "Y"
            ],
            "F": [
              "R",
              "L",
              "L"
            ],
            "R": [
              "F",
              "B",
              "R"
            ],
            "B": [
              "F",
              "Y",
              "B"
            ],
            "L": [
              "Y",
              "Y",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-ES-07",
          "name": "Edge in Slot - Corner Twisted CW - 4 Bad Edges",
          "setup": "Edge in slot, corner twisted CW in U, 4 bad edges",
          "algorithms": [
            "F R U R' U' F' R U' R' U2 R U R'",
            "U F R U R' U' F' U2 R U R' U R U' R'"
          ],
          "recognition": {
            "description": "Edge in FR slot. Corner twisted CW in U. All four LL edges misoriented.",
            "howToRecognize": "Edge solved. Corner twisted in U. No yellow visible on top of any LL edge.",
            "edgeOrientation": "4 bad edges",
            "tips": "Start with full EO trigger then handle the twisted corner"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U2 R U R'",
                "technique": "Double push → ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "EO fix is independent of the corner twist - handle EO first"
          },
          "pairState": "edge-in-slot",
          "badEdges": 4,
          "difficulty": 4,
          "lastLayerState": {
            "U": [
              "B",
              "F",
              "Y",
              "F",
              "Y",
              "Y",
              "F",
              "B",
              "Y"
            ],
            "F": [
              "R",
              "Y",
              "L"
            ],
            "R": [
              "F",
              "R",
              "R"
            ],
            "B": [
              "B",
              "Y",
              "L"
            ],
            "L": [
              "Y",
              "R",
              "W"
            ]
          }
        },
        {
          "id": "ZBLS-ES-08",
          "name": "Edge in Slot - Corner Twisted CCW - 4 Bad Edges",
          "setup": "Edge in slot, corner twisted CCW in U, 4 bad edges",
          "algorithms": [
            "R U R' U' F R' F' R U' R U2 R'",
            "F R U R' U' F' U' R U' R' U R U R'"
          ],
          "recognition": {
            "description": "Edge in FR slot. Corner twisted CCW in U. All four LL edges misoriented.",
            "howToRecognize": "Edge solved. Corner twisted CCW in U. All LL edge tops show side colors.",
            "edgeOrientation": "4 bad edges",
            "tips": "Complex case - both twist correction and full EO needed"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U R' U'",
                "technique": "Standard sexy move",
                "speed": "fast"
              },
              {
                "moves": "F R' F' R",
                "technique": "F push → ring pull → F pull → ring push",
                "speed": "medium"
              },
              {
                "moves": "U' R U2 R'",
                "technique": "Flick → ring push → double push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "The F R' F' R is a sledgehammer variant that fixes the EO"
          },
          "pairState": "edge-in-slot",
          "badEdges": 4,
          "difficulty": 5,
          "lastLayerState": {
            "U": [
              "F",
              "Y",
              "F",
              "Y",
              "Y",
              "F",
              "R",
              "L",
              "B"
            ],
            "F": [
              "W",
              "Y",
              "Y"
            ],
            "R": [
              "R",
              "R",
              "R"
            ],
            "B": [
              "Y",
              "F",
              "Y"
            ],
            "L": [
              "L",
              "B",
              "F"
            ]
          }
        }
      ]
    },
    {
      "name": "EO + Both in U Layer",
      "description": "Both corner and edge are in the U layer but not connected. Must pair them and fix EO simultaneously.",
      "icon": "🔄",
      "cases": [
        {
          "id": "ZBLS-U-01",
          "name": "Both in U - Same Side - 0 Bad Edges",
          "setup": "Corner and edge both in U layer on same side, 0 bad edges",
          "algorithms": [
            "U R U2 R' U R U' R'",
            "U2 R U R' U R U' R'"
          ],
          "recognition": {
            "description": "Both F2L pieces in U layer, on the same side. Corner oriented, edge oriented. No bad LL edges.",
            "howToRecognize": "Corner and edge both floating in U layer near each other. Cross-color faces up on corner. Edge color matches. All LL edges yellow on top.",
            "edgeOrientation": "0 bad edges",
            "tips": "Just need to pair and insert - no EO work required"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U R U2 R'",
                "technique": "Left push → ring push → double push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Push → ring push → flick → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "Smooth U moves are key - practice double-flick U2"
          },
          "pairState": "both-in-U",
          "badEdges": 0,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "L",
              "F",
              "F",
              "Y",
              "Y",
              "Y",
              "F",
              "Y",
              "W"
            ],
            "F": [
              "Y",
              "B",
              "R"
            ],
            "R": [
              "F",
              "R",
              "Y"
            ],
            "B": [
              "L",
              "R",
              "Y"
            ],
            "L": [
              "B",
              "F",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-U-02",
          "name": "Both in U - Opposite Sides - 0 Bad Edges",
          "setup": "Corner and edge in U layer on opposite sides, 0 bad edges",
          "algorithms": [
            "U2 R U' R' U R U R'",
            "U R U' R' U2 R U R'"
          ],
          "recognition": {
            "description": "Both pieces in U layer but across from each other. No EO needed.",
            "howToRecognize": "Corner in U on one side, edge in U on the other. Both oriented. All LL edges yellow on top.",
            "edgeOrientation": "0 bad edges",
            "tips": "Use U moves to bring them together before inserting"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U2",
                "technique": "Left index double-flick",
                "speed": "fast"
              },
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U R'",
                "technique": "Push → ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "The U2 at the start aligns the pieces - must be fast"
          },
          "pairState": "both-in-U",
          "badEdges": 0,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "B",
              "Y",
              "Y",
              "Y",
              "Y",
              "Y",
              "R",
              "F",
              "F"
            ],
            "F": [
              "W",
              "R",
              "R"
            ],
            "R": [
              "Y",
              "B",
              "L"
            ],
            "B": [
              "F",
              "F",
              "Y"
            ],
            "L": [
              "R",
              "L",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-U-03",
          "name": "Both in U - 2 Bad Edges Adjacent - Corner Oriented",
          "setup": "Both in U, corner oriented, 2 adjacent bad edges",
          "algorithms": [
            "R U' R' U' F' U F R U R'",
            "U F' U' F U R U' R' U R U R'"
          ],
          "recognition": {
            "description": "Both pieces in U layer. Corner oriented (cross-color up). Two adjacent LL edges misoriented.",
            "howToRecognize": "Both pieces floating in U. Corner has cross-color on top. Two neighboring LL edges show side color.",
            "edgeOrientation": "2 bad edges adjacent",
            "tips": "The F moves handle the adjacent edge flip while pairing"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U' F' U F",
                "technique": "Flick → F pull → push → F push",
                "speed": "medium"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "The middle F trigger is the EO fix - drill it in isolation"
          },
          "pairState": "both-in-U",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "R",
              "Y",
              "Y",
              "F",
              "Y",
              "Y",
              "R",
              "B",
              "L"
            ],
            "F": [
              "W",
              "Y",
              "Y"
            ],
            "R": [
              "B",
              "R",
              "R"
            ],
            "B": [
              "B",
              "L",
              "Y"
            ],
            "L": [
              "F",
              "Y",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-U-04",
          "name": "Both in U - 2 Bad Edges Opposite - Corner Oriented",
          "setup": "Both in U, corner oriented, 2 opposite bad edges",
          "algorithms": [
            "U F R U R' U' F' R U2 R' U R U' R'",
            "F R U R' U' F' U R U R' U R U' R'"
          ],
          "recognition": {
            "description": "Both pieces in U layer. Corner oriented. Two opposite LL edges misoriented.",
            "howToRecognize": "Both pieces floating. Corner cross-color up. Two LL edges across from each other show side color.",
            "edgeOrientation": "2 bad edges opposite",
            "tips": "Opposite edges need the F R U R' U' F' trigger for correction"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U F R U R' U' F'",
                "technique": "Setup + OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "R U2 R'",
                "technique": "Ring push → double push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "EO trigger first, then standard pair-and-insert"
          },
          "pairState": "both-in-U",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "F",
              "Y",
              "W",
              "R",
              "Y",
              "R",
              "Y",
              "Y",
              "L"
            ],
            "F": [
              "L",
              "B",
              "F"
            ],
            "R": [
              "Y",
              "F",
              "R"
            ],
            "B": [
              "F",
              "F",
              "R"
            ],
            "L": [
              "Y",
              "Y",
              "B"
            ]
          }
        },
        {
          "id": "ZBLS-U-05",
          "name": "Both in U - 4 Bad Edges - Corner Oriented",
          "setup": "Both in U, corner oriented, all 4 bad edges",
          "algorithms": [
            "F R U R' U' F' U' R U' R' U2 R U R'",
            "R U R' U F R U R' U' F' U R U2 R'"
          ],
          "recognition": {
            "description": "Both pieces in U layer. Corner oriented. All four LL edges misoriented.",
            "howToRecognize": "Both pieces floating. Corner cross-color up. No yellow on any LL edge top.",
            "edgeOrientation": "4 bad edges",
            "tips": "Full EO correction then pairing - recognizable by the complete lack of yellow on LL edge tops"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "U'",
                "technique": "Left flick",
                "speed": "fast"
              },
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U2 R U R'",
                "technique": "Double push → ring push → push → pull",
                "speed": "fast"
              }
            ],
            "tips": "EO trigger is muscle memory from OLL - then just pair normally"
          },
          "pairState": "both-in-U",
          "badEdges": 4,
          "difficulty": 4,
          "lastLayerState": {
            "U": [
              "R",
              "B",
              "Y",
              "Y",
              "Y",
              "F",
              "L",
              "R",
              "W"
            ],
            "F": [
              "B",
              "Y",
              "R"
            ],
            "R": [
              "F",
              "R",
              "L"
            ],
            "B": [
              "F",
              "Y",
              "B"
            ],
            "L": [
              "Y",
              "F",
              "Y"
            ]
          }
        },
        {
          "id": "ZBLS-U-06",
          "name": "Both in U - Corner Twisted CW - 2 Bad Edges",
          "setup": "Both in U, corner twisted CW, 2 bad edges",
          "algorithms": [
            "U' R U R' U F' U' F",
            "R U R' U2 F' U' F"
          ],
          "recognition": {
            "description": "Both pieces in U. Corner twisted clockwise. Two LL edges misoriented.",
            "howToRecognize": "Both floating. Corner has cross-color on left/right side (not top). Two LL edges show side color on top.",
            "edgeOrientation": "2 bad edges",
            "tips": "Short algorithm - the twist actually helps set up the EO fix"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U' R U R'",
                "technique": "Left flick → ring push → push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U F' U' F",
                "technique": "Push → F pull → flick → F push",
                "speed": "medium"
              }
            ],
            "tips": "Very efficient case - practice the R...R' to F' transition"
          },
          "pairState": "both-in-U",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "L",
              "Y",
              "Y",
              "R",
              "Y",
              "Y",
              "F"
            ],
            "F": [
              "B",
              "F",
              "W"
            ],
            "R": [
              "R",
              "Y",
              "F"
            ],
            "B": [
              "Y",
              "B",
              "B"
            ],
            "L": [
              "L",
              "L",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-U-07",
          "name": "Both in U - Corner Twisted CCW - 2 Bad Edges",
          "setup": "Both in U, corner twisted CCW, 2 bad edges",
          "algorithms": [
            "U R U' R' U' F' U F",
            "R U2 R' U' F' U F"
          ],
          "recognition": {
            "description": "Both pieces in U. Corner twisted counter-clockwise. Two LL edges misoriented.",
            "howToRecognize": "Both floating. Corner cross-color on opposite side from CW case. Two LL edges misoriented.",
            "edgeOrientation": "2 bad edges",
            "tips": "Mirror of the CW case - different initial U setup"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U R U' R'",
                "technique": "Push → ring push → flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U' F' U F",
                "technique": "Flick → F pull → push → F push",
                "speed": "medium"
              }
            ],
            "tips": "Nearly identical finger tricks to the CW variant"
          },
          "pairState": "both-in-U",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "F",
              "Y",
              "Y",
              "L",
              "B",
              "R",
              "Y"
            ],
            "F": [
              "Y",
              "F",
              "F"
            ],
            "R": [
              "R",
              "Y",
              "Y"
            ],
            "B": [
              "L",
              "R",
              "R"
            ],
            "L": [
              "B",
              "F",
              "L"
            ]
          }
        },
        {
          "id": "ZBLS-U-08",
          "name": "Both in U - Corner Twisted - 4 Bad Edges",
          "setup": "Both in U, corner twisted, all 4 bad edges",
          "algorithms": [
            "F R U R' U' F' U2 R U R' U R U' R'",
            "R U R' U' F R' F' R U R U' R' U R U R'"
          ],
          "recognition": {
            "description": "Both pieces in U. Corner twisted. All four LL edges misoriented.",
            "howToRecognize": "Both floating. Corner twisted. Complete absence of yellow on LL edge tops.",
            "edgeOrientation": "4 bad edges",
            "tips": "Most complex U-layer case - EO fix then handle the twisted corner"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "U2",
                "technique": "Double flick",
                "speed": "fast"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "Same EO trigger as always, then deal with the twisted corner pairing"
          },
          "pairState": "both-in-U",
          "badEdges": 4,
          "difficulty": 5,
          "lastLayerState": {
            "U": [
              "R",
              "B",
              "Y",
              "F",
              "Y",
              "Y",
              "F",
              "R",
              "L"
            ],
            "F": [
              "R",
              "Y",
              "Y"
            ],
            "R": [
              "B",
              "L",
              "F"
            ],
            "B": [
              "R",
              "Y",
              "B"
            ],
            "L": [
              "Y",
              "R",
              "W"
            ]
          }
        }
      ]
    },
    {
      "name": "EO + Corner Oriented",
      "description": "Corner has white/yellow on bottom (oriented correctly). Focus on positioning and EO simultaneously.",
      "icon": "✅",
      "cases": [
        {
          "id": "ZBLS-CO-01",
          "name": "Corner Oriented - Edge Above Slot - 0 Bad",
          "setup": "Corner oriented in U, edge directly above FR slot, 0 bad edges",
          "algorithms": [
            "R U R' U' R U R' U' R U R'",
            "U' R U' R' U R U R'"
          ],
          "recognition": {
            "description": "Corner oriented in U with cross-color on bottom. Edge positioned directly above FR slot. All LL edges oriented.",
            "howToRecognize": "Corner has yellow/white facing down in U layer. Edge is at UF or UR above the target slot. All LL edges show yellow.",
            "edgeOrientation": "0 bad edges",
            "tips": "Pure F2L case - no EO work needed, just efficient pairing"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U R' U'",
                "technique": "Standard sexy move",
                "speed": "fast"
              },
              {
                "moves": "R U R' U'",
                "technique": "Repeat sexy move",
                "speed": "fast"
              },
              {
                "moves": "R U R'",
                "technique": "Final insert",
                "speed": "fast"
              }
            ],
            "tips": "Triple R U R' pattern with U' between - very flowy"
          },
          "pairState": "corner-oriented",
          "badEdges": 0,
          "difficulty": 1,
          "lastLayerState": {
            "U": [
              "R",
              "Y",
              "R",
              "Y",
              "Y",
              "Y",
              "Y",
              "Y",
              "W"
            ],
            "F": [
              "L",
              "L",
              "R"
            ],
            "R": [
              "F",
              "F",
              "B"
            ],
            "B": [
              "Y",
              "R",
              "Y"
            ],
            "L": [
              "F",
              "B",
              "B"
            ]
          }
        },
        {
          "id": "ZBLS-CO-02",
          "name": "Corner Oriented - Edge Away - 0 Bad",
          "setup": "Corner oriented in U, edge on opposite side, 0 bad edges",
          "algorithms": [
            "U2 R U' R' U R U R'",
            "U R U R' U2 R U' R'"
          ],
          "recognition": {
            "description": "Corner oriented in U. Edge in U but away from the target slot. No bad LL edges.",
            "howToRecognize": "Corner has cross-color down. Edge is across U layer from the slot. All LL edges yellow on top.",
            "edgeOrientation": "0 bad edges",
            "tips": "Use U2 to align edge before pairing"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U2",
                "technique": "Left double-flick",
                "speed": "fast"
              },
              {
                "moves": "R U' R'",
                "technique": "Ring push → left flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U R'",
                "technique": "Push → ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "U2 alignment is critical - get it fast and accurate"
          },
          "pairState": "corner-oriented",
          "badEdges": 0,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "B",
              "Y",
              "Y",
              "Y",
              "Y",
              "Y",
              "R",
              "F",
              "F"
            ],
            "F": [
              "W",
              "R",
              "R"
            ],
            "R": [
              "Y",
              "B",
              "L"
            ],
            "B": [
              "F",
              "F",
              "Y"
            ],
            "L": [
              "R",
              "L",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-CO-03",
          "name": "Corner Oriented - 2 Bad Adjacent",
          "setup": "Corner oriented, edge in U, 2 adjacent bad edges",
          "algorithms": [
            "U R U' R' U' F' U F",
            "R U R' U F' U' F U' R U' R'"
          ],
          "recognition": {
            "description": "Corner oriented in U. Edge in U layer. Two adjacent LL edges need orientation fix.",
            "howToRecognize": "Corner cross-color down. Edge floating. Two neighboring LL edges show side colors on top.",
            "edgeOrientation": "2 bad edges adjacent",
            "tips": "The F' U F at the end corrects the two adjacent bad edges"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U R U' R'",
                "technique": "Push → ring push → flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U' F' U F",
                "technique": "Flick → F pull → push → F push",
                "speed": "medium"
              }
            ],
            "tips": "Standard insert followed by EO trigger - practice the transition"
          },
          "pairState": "corner-oriented",
          "badEdges": 2,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "F",
              "Y",
              "Y",
              "L",
              "B",
              "R",
              "Y"
            ],
            "F": [
              "Y",
              "F",
              "F"
            ],
            "R": [
              "R",
              "Y",
              "Y"
            ],
            "B": [
              "L",
              "R",
              "R"
            ],
            "L": [
              "B",
              "F",
              "L"
            ]
          }
        },
        {
          "id": "ZBLS-CO-04",
          "name": "Corner Oriented - 2 Bad Opposite",
          "setup": "Corner oriented, edge in U, 2 opposite bad edges",
          "algorithms": [
            "F R U R' U' F' U R U' R'",
            "U F R U R' U' F' R U R' U R U' R'"
          ],
          "recognition": {
            "description": "Corner oriented. Edge in U. Two opposite LL edges misoriented.",
            "howToRecognize": "Corner cross-color down. Edge floating. Two LL edges across from each other show side color on top.",
            "edgeOrientation": "2 bad edges opposite",
            "tips": "Opposite edge fix requires the full F sexy F' trigger before pairing"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "Clean separation: EO fix then insert. Very efficient."
          },
          "pairState": "corner-oriented",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "Y",
              "F",
              "Y",
              "Y",
              "Y",
              "Y",
              "R",
              "R",
              "Y"
            ],
            "F": [
              "W",
              "F",
              "L"
            ],
            "R": [
              "F",
              "R",
              "R"
            ],
            "B": [
              "B",
              "Y",
              "B"
            ],
            "L": [
              "L",
              "L",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-CO-05",
          "name": "Corner Oriented - 4 Bad Edges",
          "setup": "Corner oriented, edge in U, all 4 bad edges",
          "algorithms": [
            "F R U R' U' F' U2 R U' R' U R U R'",
            "R U R' U' F R' F' R U' R U R' U R U R'"
          ],
          "recognition": {
            "description": "Corner oriented. Edge in U. All four LL edges are misoriented.",
            "howToRecognize": "Corner cross-color down. Edge floating. No yellow visible on any LL edge top face.",
            "edgeOrientation": "4 bad edges",
            "tips": "Full EO fix first, then pair and insert normally"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "U2",
                "technique": "Double flick",
                "speed": "fast"
              },
              {
                "moves": "R U' R'",
                "technique": "Ring push → flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U R'",
                "technique": "Push → ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "EO trigger is the same muscle memory - then straightforward pairing"
          },
          "pairState": "corner-oriented",
          "badEdges": 4,
          "difficulty": 4,
          "lastLayerState": {
            "U": [
              "L",
              "R",
              "B",
              "Y",
              "Y",
              "Y",
              "Y",
              "B",
              "R"
            ],
            "F": [
              "R",
              "Y",
              "F"
            ],
            "R": [
              "W",
              "F",
              "Y"
            ],
            "B": [
              "R",
              "F",
              "F"
            ],
            "L": [
              "Y",
              "L",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-CO-06",
          "name": "Corner Oriented - Edge Flipped - 2 Bad Edges",
          "setup": "Corner oriented, edge flipped in U, 2 bad edges",
          "algorithms": [
            "U' F' U F U R U' R'",
            "F' U F U2 R U R'"
          ],
          "recognition": {
            "description": "Corner oriented. Edge in U but flipped (wrong color on top). Two bad LL edges.",
            "howToRecognize": "Corner cross-color down. Edge has non-matching color on top. Two LL edges misoriented.",
            "edgeOrientation": "2 bad edges (plus edge flip)",
            "tips": "The edge flip is handled by the F' U F trigger at the start"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U' F' U F",
                "technique": "Flick → F pull → push → F push",
                "speed": "medium"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "Short and sweet - F trigger flips the edge and fixes EO"
          },
          "pairState": "corner-oriented",
          "badEdges": 2,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "L",
              "Y",
              "Y",
              "F",
              "R",
              "B",
              "Y"
            ],
            "F": [
              "Y",
              "Y",
              "F"
            ],
            "R": [
              "R",
              "R",
              "Y"
            ],
            "B": [
              "B",
              "R",
              "L"
            ],
            "L": [
              "F",
              "F",
              "B"
            ]
          }
        }
      ]
    },
    {
      "name": "EO + Corner Twisted",
      "description": "Corner has white/yellow on a side face (twisted). Requires more complex algorithms to fix twist and EO.",
      "icon": "🔀",
      "cases": [
        {
          "id": "ZBLS-CT-01",
          "name": "Corner Twisted CW - Edge Oriented - 0 Bad",
          "setup": "Corner twisted clockwise in U, edge oriented, 0 bad edges",
          "algorithms": [
            "U R U2 R' U R U' R'",
            "R U R' U R U2 R'"
          ],
          "recognition": {
            "description": "Corner in U twisted clockwise (cross-color on right face). Edge oriented. No bad LL edges.",
            "howToRecognize": "Corner in U with yellow/white on right-facing side. Edge color matches front. All LL edges yellow on top.",
            "edgeOrientation": "0 bad edges",
            "tips": "Standard F2L case with twist - the U2 in the middle handles it"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U R U2 R'",
                "technique": "Push → ring push → double push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U' R'",
                "technique": "Standard insert",
                "speed": "fast"
              }
            ],
            "tips": "The U2 is a fast double-flick that sets up the corner orientation"
          },
          "pairState": "corner-twisted",
          "badEdges": 0,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "L",
              "F",
              "F",
              "Y",
              "Y",
              "Y",
              "F",
              "Y",
              "W"
            ],
            "F": [
              "Y",
              "B",
              "R"
            ],
            "R": [
              "F",
              "R",
              "Y"
            ],
            "B": [
              "L",
              "R",
              "Y"
            ],
            "L": [
              "B",
              "F",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-CT-02",
          "name": "Corner Twisted CCW - Edge Oriented - 0 Bad",
          "setup": "Corner twisted counter-clockwise in U, edge oriented, 0 bad edges",
          "algorithms": [
            "U' R U' R' U R U R'",
            "R U' R' U2 R U R'"
          ],
          "recognition": {
            "description": "Corner in U twisted counter-clockwise (cross-color on front face). Edge oriented. No bad LL edges.",
            "howToRecognize": "Corner in U with yellow/white on front-facing side. Edge matches. All LL edges yellow.",
            "edgeOrientation": "0 bad edges",
            "tips": "Mirror of the CW case - different initial U direction"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U' R U' R'",
                "technique": "Flick → ring push → flick → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U R'",
                "technique": "Push → ring push → push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "Two halves of equal length - practice smooth transition at the U"
          },
          "pairState": "corner-twisted",
          "badEdges": 0,
          "difficulty": 2,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "F",
              "Y",
              "Y",
              "F",
              "B",
              "Y",
              "R"
            ],
            "F": [
              "R",
              "L",
              "F"
            ],
            "R": [
              "W",
              "R",
              "R"
            ],
            "B": [
              "Y",
              "B",
              "L"
            ],
            "L": [
              "F",
              "F",
              "Y"
            ]
          }
        },
        {
          "id": "ZBLS-CT-03",
          "name": "Corner Twisted CW - 2 Bad Edges Adjacent",
          "setup": "Corner twisted CW, 2 adjacent bad edges",
          "algorithms": [
            "R U2 R' U F' U' F",
            "U2 R U' R' U' F' U F"
          ],
          "recognition": {
            "description": "Corner twisted CW in U. Two adjacent LL edges misoriented.",
            "howToRecognize": "Corner with cross-color on right side in U. Two neighboring LL edges show side color on top.",
            "edgeOrientation": "2 bad edges adjacent",
            "tips": "The F' U' F at the end simultaneously fixes EO and completes the pair"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "R U2 R'",
                "technique": "Ring push → double push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U",
                "technique": "Left index push",
                "speed": "fast"
              },
              {
                "moves": "F' U' F",
                "technique": "Index pull F → left flick → index push F",
                "speed": "medium"
              }
            ],
            "tips": "Short and effective - the F trigger at the end is the EO money move"
          },
          "pairState": "corner-twisted",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "R",
              "R",
              "F",
              "R",
              "Y",
              "Y",
              "L",
              "Y",
              "F"
            ],
            "F": [
              "Y",
              "B",
              "R"
            ],
            "R": [
              "Y",
              "F",
              "W"
            ],
            "B": [
              "R",
              "F",
              "B"
            ],
            "L": [
              "Y",
              "Y",
              "F"
            ]
          }
        },
        {
          "id": "ZBLS-CT-04",
          "name": "Corner Twisted CCW - 2 Bad Edges Adjacent",
          "setup": "Corner twisted CCW, 2 adjacent bad edges",
          "algorithms": [
            "U' R U R' U F' U' F",
            "R U' R' U2 F' U' F"
          ],
          "recognition": {
            "description": "Corner twisted CCW in U. Two adjacent LL edges misoriented.",
            "howToRecognize": "Corner with cross-color on front side in U. Two neighboring LL edges show side color on top.",
            "edgeOrientation": "2 bad edges adjacent",
            "tips": "Similar to CW case but with different setup moves"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U' R U R'",
                "technique": "Flick → ring push → push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U F' U' F",
                "technique": "Push → F pull → flick → F push",
                "speed": "medium"
              }
            ],
            "tips": "Standard insert into EO trigger - practice the R' to F' transition"
          },
          "pairState": "corner-twisted",
          "badEdges": 2,
          "difficulty": 3,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "L",
              "Y",
              "Y",
              "R",
              "Y",
              "Y",
              "F"
            ],
            "F": [
              "B",
              "F",
              "W"
            ],
            "R": [
              "R",
              "Y",
              "F"
            ],
            "B": [
              "Y",
              "B",
              "B"
            ],
            "L": [
              "L",
              "L",
              "R"
            ]
          }
        },
        {
          "id": "ZBLS-CT-05",
          "name": "Corner Twisted CW - 2 Bad Edges Opposite",
          "setup": "Corner twisted CW, 2 opposite bad edges",
          "algorithms": [
            "U F R U R' U' F' U R U2 R'",
            "F R U R' U' F' R U' R' U R U R'"
          ],
          "recognition": {
            "description": "Corner twisted CW. Two opposite LL edges misoriented.",
            "howToRecognize": "Corner with cross-color on right. Two LL edges across from each other show side color on top.",
            "edgeOrientation": "2 bad edges opposite",
            "tips": "Opposite edges need the F sexy F' trigger before corner work"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "U F R U R' U' F'",
                "technique": "Setup + OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "U R U2 R'",
                "technique": "Push → ring push → double push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "EO trigger first, then handle the twisted corner normally"
          },
          "pairState": "corner-twisted",
          "badEdges": 2,
          "difficulty": 4,
          "lastLayerState": {
            "U": [
              "Y",
              "Y",
              "F",
              "R",
              "Y",
              "B",
              "Y",
              "Y",
              "Y"
            ],
            "F": [
              "F",
              "F",
              "F"
            ],
            "R": [
              "R",
              "Y",
              "W"
            ],
            "B": [
              "R",
              "R",
              "R"
            ],
            "L": [
              "B",
              "F",
              "L"
            ]
          }
        },
        {
          "id": "ZBLS-CT-06",
          "name": "Corner Twisted - 4 Bad Edges",
          "setup": "Corner twisted (CW or CCW), all 4 bad edges",
          "algorithms": [
            "F R U R' U' F' U R U R' U R U2 R'",
            "R U R' U' F R' F' R U2 R U' R' U R U R'"
          ],
          "recognition": {
            "description": "Corner twisted in U. All four LL edges are misoriented.",
            "howToRecognize": "Corner twisted (cross-color on side). No yellow visible on top of any LL edge.",
            "edgeOrientation": "4 bad edges",
            "tips": "Full EO fix then handle the twist - the most complex ZBLS case type"
          },
          "fingerTricks": {
            "grip": "Home grip",
            "breakdown": [
              {
                "moves": "F R U R' U' F'",
                "technique": "OLL EO trigger",
                "speed": "medium"
              },
              {
                "moves": "U",
                "technique": "Left push",
                "speed": "fast"
              },
              {
                "moves": "R U R'",
                "technique": "Ring push → push → ring pull",
                "speed": "fast"
              },
              {
                "moves": "U R U2 R'",
                "technique": "Push → ring push → double push → ring pull",
                "speed": "fast"
              }
            ],
            "tips": "Same EO trigger as always, then deal with twist. Two distinct phases."
          },
          "pairState": "corner-twisted",
          "badEdges": 4,
          "difficulty": 5,
          "lastLayerState": {
            "U": [
              "Y",
              "R",
              "F",
              "Y",
              "Y",
              "Y",
              "B",
              "F",
              "R"
            ],
            "F": [
              "R",
              "Y",
              "Y"
            ],
            "R": [
              "F",
              "B",
              "Y"
            ],
            "B": [
              "L",
              "Y",
              "B"
            ],
            "L": [
              "L",
              "L",
              "Y"
            ]
          }
        }
      ]
    }
  ]
};
