// Auto-imported from Component_Kit Pricing.pdf — source prices preserved.
// Suggested component lists are UNVERIFIED and require administrator approval.
export type AcademicProject = {
  id: number; sourceName: string; displayName: string; grade: string
  price: number | null; threeDPrice: number | null; category: string
  image: string; difficulty: string; description: string; workingPrinciple: string
  learningOutcomes: string[]; features: string[]
  suggestedComponents: { componentId: number; name: string; quantity: number; unitPrice: number | null }[]
  bomVerified: boolean; availability: string
}
export type ComponentProduct = {
  id: number; name: string; category: string; price: number | null
  description: string; specifications: string[]; availability: string; image?: string; images?: string[]
}
export const GRADES = ["LKG", "UKG", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10\u201312"]
export const COMPONENT_CATEGORIES = ["Microcontrollers", "Chassis", "Sensors", "LEDs", "Resistors", "Batteries, Holders and Chargers", "Jumper Wires", "Buttons and Connectors", "Motors and Wheels", "Active Components", "Displays", "Communication Modules", "Power Supply", "Other Electronic Components"]

// Source names that are just typo'd copies of the display name. Hide them so a
// project name is not shown twice (once dark, once muted) in the UI.
const DUPLICATE_SOURCE_NAMES: Record<string, string> = {
  "Balloon Car": "Baloon Car",
  "Amphibious Vehicle": "Amphibuous Vehicle",
  "Electronic Playdough": "Electronic Playdogh",
  "Piezo Electricity Generator (2)": "Piezo Elctricity Genrator (2)",
  "Laser Security System": "Lazer Security System",
  "Dry Wet Waste Separator": "Dry Wet Waste Seperator",
  "Color Separator (Software Project)": "Color seperator (Software Project)",
  "Python Game (Space Invaders)": "Python game ( Space Iinvadors)",
  "Smart Trolley": "Smart Trolly",
}

export function isDuplicateProjectName(displayName: string, sourceName: string): boolean {
  const normalizedDisplay = displayName.trim().toLowerCase()
  const normalizedSource = sourceName.trim().toLowerCase()
  if (!normalizedSource || normalizedSource === normalizedDisplay) return true
  return (DUPLICATE_SOURCE_NAMES[displayName.trim()] || "").toLowerCase() === normalizedSource
}
export const academicProjects: AcademicProject[] = [
  {
    "id": 1,
    "sourceName": "Paper Light",
    "displayName": "Paper Light",
    "grade": "LKG",
    "price": 230,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/paper-traffic-light.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on lkg learning kit for “Paper Light”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 2,
    "sourceName": "Baloon Car",
    "displayName": "Balloon Car",
    "grade": "LKG",
    "price": 245,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/balloon-car.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on lkg learning kit for “Baloon Car”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 3,
    "sourceName": "Wooden Plane",
    "displayName": "Wooden Plane",
    "grade": "LKG",
    "price": 300,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/wooden-plane.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on lkg learning kit for “Wooden Plane”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 4,
    "sourceName": "Doorbell",
    "displayName": "Doorbell",
    "grade": "LKG",
    "price": 790,
    "threeDPrice": 1235,
    "category": "Electronics",
    "image": "/catalogue/projects/ultrasonic-doorbell.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on lkg learning kit for “Doorbell”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 5,
    "sourceName": "Amphibuous Vehicle",
    "displayName": "Amphibious Vehicle",
    "grade": "LKG",
    "price": 455,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/amphibious-vehicle.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on lkg learning kit for “Amphibuous Vehicle”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 6,
    "sourceName": "Earth Day Night Cycle",
    "displayName": "Earth Day Night Cycle",
    "grade": "LKG",
    "price": 245,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/earth-day-night-cycle.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on lkg learning kit for “Earth Day Night Cycle”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 7,
    "sourceName": "Paper Traffic Light",
    "displayName": "Paper Traffic Light",
    "grade": "UKG",
    "price": 230,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/paper-traffic-light.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on ukg learning kit for “Paper Traffic Light”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 8,
    "sourceName": "Ping Pong Car ( Dancing Robot)",
    "displayName": "Ping Pong Car ( Dancing Robot)",
    "grade": "UKG",
    "price": 540,
    "threeDPrice": 840,
    "category": "Robotics",
    "image": "/catalogue/projects/ping-pong-car.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on ukg learning kit for “Ping Pong Car ( Dancing Robot)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 9,
    "sourceName": "Touch Activated Light",
    "displayName": "Touch Activated Light",
    "grade": "UKG",
    "price": 310,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/touch-activated-light.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on ukg learning kit for “Touch Activated Light”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 10,
    "sourceName": "3 D Hologram",
    "displayName": "3 D Hologram",
    "grade": "UKG",
    "price": 215,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/3d-hologram.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on ukg learning kit for “3 D Hologram”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 11,
    "sourceName": "Electronic Playdogh",
    "displayName": "Electronic Playdough",
    "grade": "UKG",
    "price": 280,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/electronic-playdough.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on ukg learning kit for “Electronic Playdogh”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 12,
    "sourceName": "Good food / Bad food detector",
    "displayName": "Good food / Bad food detector",
    "grade": "UKG",
    "price": 310,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/good-bad-food-detector.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on ukg learning kit for “Good food / Bad food detector”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 13,
    "sourceName": "Wind Car",
    "displayName": "Wind Car",
    "grade": "Grade 1",
    "price": 370,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/wind-car.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 1 learning kit for “Wind Car”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 14,
    "sourceName": "Salt Water lamp",
    "displayName": "Salt Water lamp",
    "grade": "Grade 1",
    "price": 560,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/salt-water-lamp.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 1 learning kit for “Salt Water lamp”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 15,
    "sourceName": "Wind Turbine",
    "displayName": "Wind Turbine",
    "grade": "Grade 1",
    "price": 300,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/wind-turbine.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 1 learning kit for “Wind Turbine”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 16,
    "sourceName": "Musical Buzzer",
    "displayName": "Musical Buzzer",
    "grade": "Grade 1",
    "price": 235,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/musical-buzzer.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 1 learning kit for “Musical Buzzer”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1053,
        "name": "Buzzer 5V Active",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 17,
    "sourceName": "Magnet Fishing Game",
    "displayName": "Magnet Fishing Game",
    "grade": "Grade 1",
    "price": 290,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/magnetic-fishing.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 1 learning kit for “Magnet Fishing Game”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 18,
    "sourceName": "Piezo Elctricity Genrator (2)",
    "displayName": "Piezo Electricity Generator (2)",
    "grade": "Grade 1",
    "price": 200,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/piezo-electricity-generator.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 1 learning kit for “Piezo Elctricity Genrator (2)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 19,
    "sourceName": "Simple Magnetic Motor",
    "displayName": "Simple Magnetic Motor",
    "grade": "Grade 1",
    "price": 235,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/simple-magnetic-motor.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 1 learning kit for “Simple Magnetic Motor”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1009,
        "name": "L293D Motor Driver Shield",
        "quantity": 1,
        "unitPrice": 240
      },
      {
        "componentId": 1056,
        "name": "BO Motor",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1055,
        "name": "DC Motor",
        "quantity": 1,
        "unitPrice": 30
      },
      {
        "componentId": 1062,
        "name": "SG90 Servo Motor",
        "quantity": 1,
        "unitPrice": 125
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 20,
    "sourceName": "Magnetic Plane",
    "displayName": "Magnetic Plane",
    "grade": "Grade 1",
    "price": 230,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/magnetic-plane.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 1 learning kit for “Magnetic Plane”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 21,
    "sourceName": "Motion Bot",
    "displayName": "Motion Bot",
    "grade": "Grade 2",
    "price": 380,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/motion-bot.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 2 learning kit for “Motion Bot”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 22,
    "sourceName": "Solar Car (Including Cell)",
    "displayName": "Solar Car (Including Cell)",
    "grade": "Grade 2",
    "price": 570,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/solar-car.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 2 learning kit for “Solar Car (Including Cell)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 23,
    "sourceName": "Touch light",
    "displayName": "Touch light",
    "grade": "Grade 2",
    "price": 190,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/touch-light.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 2 learning kit for “Touch light”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 24,
    "sourceName": "Solar Device ( light and fan)",
    "displayName": "Solar Device ( light and fan)",
    "grade": "Grade 2",
    "price": 265,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/solar-device.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 2 learning kit for “Solar Device ( light and fan)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 25,
    "sourceName": "RC mini Bus",
    "displayName": "RC mini Bus",
    "grade": "Grade 2",
    "price": 1535,
    "threeDPrice": 2215,
    "category": "Robotics",
    "image": "/catalogue/projects/rc-mini-bus.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 2 learning kit for “RC mini Bus”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 26,
    "sourceName": "Rain Detector Device",
    "displayName": "Rain Detector Device",
    "grade": "Grade 2",
    "price": 1400,
    "threeDPrice": 2145,
    "category": "Electronics",
    "image": "/catalogue/projects/rain-detector-device.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 2 learning kit for “Rain Detector Device”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 27,
    "sourceName": "Baking Soda V olcano",
    "displayName": "Baking Soda V olcano",
    "grade": "Grade 2",
    "price": 775,
    "threeDPrice": 1180,
    "category": "Electronics",
    "image": "/catalogue/projects/baking-soda-volcano.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 2 learning kit for “Baking Soda V olcano”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 28,
    "sourceName": "Magnetic Track Train",
    "displayName": "Magnetic Track Train",
    "grade": "Grade 2",
    "price": 325,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/magnetic-track-train.jpg",
    "difficulty": "Beginner",
    "description": "A hands-on grade 2 learning kit for “Magnetic Track Train”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 29,
    "sourceName": "Water Dispenser",
    "displayName": "Water Dispenser",
    "grade": "Grade 3",
    "price": 380,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/water-dispenser.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 3 learning kit for “Water Dispenser”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 30,
    "sourceName": "Radio Based Mini Car",
    "displayName": "Radio Based Mini Car",
    "grade": "Grade 3",
    "price": 570,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/radio-based-mini-car.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 3 learning kit for “Radio Based Mini Car”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 31,
    "sourceName": "Sensor Based Touch Light",
    "displayName": "Sensor Based Touch Light",
    "grade": "Grade 3",
    "price": 160,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/sensor-based-touch-light.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 3 learning kit for “Sensor Based Touch Light”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1018,
        "name": "Ultrasonic Sensor",
        "quantity": 1,
        "unitPrice": 120
      },
      {
        "componentId": 1014,
        "name": "PIR Sensor",
        "quantity": 1,
        "unitPrice": 110
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 32,
    "sourceName": "Earthquake Alarm",
    "displayName": "Earthquake Alarm",
    "grade": "Grade 3",
    "price": 300,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/earthquake-alarm-using-vibration-sensor.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 3 learning kit for “Earthquake Alarm”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 33,
    "sourceName": "Telegraph System",
    "displayName": "Telegraph System",
    "grade": "Grade 3",
    "price": 575,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/electronic-telegraphy.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 3 learning kit for “Telegraph System”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 34,
    "sourceName": "Automatic Plant Watering System",
    "displayName": "Automatic Plant Watering System",
    "grade": "Grade 3",
    "price": 380,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/automatic-plant-watering-system.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 3 learning kit for “Automatic Plant Watering System”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 35,
    "sourceName": "Water Level Indicator",
    "displayName": "Water Level Indicator",
    "grade": "Grade 3",
    "price": 245,
    "threeDPrice": 270,
    "category": "Electronics",
    "image": "/catalogue/projects/water-level-indicator.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 3 learning kit for “Water Level Indicator”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 36,
    "sourceName": "Tesla coil wireless energy",
    "displayName": "Tesla coil wireless energy",
    "grade": "Grade 3",
    "price": 540,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/tesla-coil.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 3 learning kit for “Tesla coil wireless energy”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 37,
    "sourceName": "Lazer Security System",
    "displayName": "Laser Security System",
    "grade": "Grade 4",
    "price": 640,
    "threeDPrice": 860,
    "category": "Electronics",
    "image": "/catalogue/projects/lazer-security-system.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 4 learning kit for “Lazer Security System”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 38,
    "sourceName": "Human/Object Following Car",
    "displayName": "Human/Object Following Car",
    "grade": "Grade 4",
    "price": 825,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/human-following-car.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 4 learning kit for “Human/Object Following Car”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 39,
    "sourceName": "Motion Light (Arduino)",
    "displayName": "Motion Light (Arduino)",
    "grade": "Grade 4",
    "price": 850,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/motion-light-using-arduino.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 4 learning kit for “Motion Light (Arduino)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1001,
        "name": "Arduino UNO dip",
        "quantity": 1,
        "unitPrice": 515
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 40,
    "sourceName": "Traffic Light Using Arduino",
    "displayName": "Traffic Light Using Arduino",
    "grade": "Grade 4",
    "price": 890,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/traffic-light-using-arduino.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 4 learning kit for “Traffic Light Using Arduino”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1001,
        "name": "Arduino UNO dip",
        "quantity": 1,
        "unitPrice": 515
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 41,
    "sourceName": "Li-Fi Model",
    "displayName": "Li-Fi Model",
    "grade": "Grade 4",
    "price": 1300,
    "threeDPrice": 1695,
    "category": "Electronics",
    "image": "/catalogue/projects/lifi.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 4 learning kit for “Li-Fi Model”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 42,
    "sourceName": "Intro Software Development and Coding (Software Project)",
    "displayName": "Intro Software Development and Coding (Software Project)",
    "grade": "Grade 4",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/intro-software-development.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 4 learning kit for “Intro Software Development and Coding (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 43,
    "sourceName": "Portfolio (Software Project)",
    "displayName": "Portfolio (Software Project)",
    "grade": "Grade 4",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/portfolio.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 4 learning kit for “Portfolio (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 44,
    "sourceName": "Pendulum Wave",
    "displayName": "Pendulum Wave",
    "grade": "Grade 4",
    "price": 280,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/pendulum-wave.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 4 learning kit for “Pendulum Wave”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 45,
    "sourceName": "Smart Street Light",
    "displayName": "Smart Street Light",
    "grade": "Grade 5",
    "price": 685,
    "threeDPrice": 980,
    "category": "Electronics",
    "image": "/catalogue/projects/smart-street-light.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 5 learning kit for “Smart Street Light”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 46,
    "sourceName": "Light Following Car Using Arduino",
    "displayName": "Light Following Car Using Arduino",
    "grade": "Grade 5",
    "price": 825,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/light-following-car.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 5 learning kit for “Light Following Car Using Arduino”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1001,
        "name": "Arduino UNO dip",
        "quantity": 1,
        "unitPrice": 515
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 47,
    "sourceName": "Home Automation (Ultrasonic Scale and Doorbell)",
    "displayName": "Home Automation (Ultrasonic Scale and Doorbell)",
    "grade": "Grade 5",
    "price": 970,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/ultrasonic-doorbell.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 5 learning kit for “Home Automation (Ultrasonic Scale and Doorbell)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1018,
        "name": "Ultrasonic Sensor",
        "quantity": 1,
        "unitPrice": 120
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 48,
    "sourceName": "Servo Motor Control Using Joystick",
    "displayName": "Servo Motor Control Using Joystick",
    "grade": "Grade 5",
    "price": 1310,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/servo-controller-using-joystick.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 5 learning kit for “Servo Motor Control Using Joystick”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1009,
        "name": "L293D Motor Driver Shield",
        "quantity": 1,
        "unitPrice": 240
      },
      {
        "componentId": 1056,
        "name": "BO Motor",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1055,
        "name": "DC Motor",
        "quantity": 1,
        "unitPrice": 30
      },
      {
        "componentId": 1062,
        "name": "SG90 Servo Motor",
        "quantity": 1,
        "unitPrice": 125
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 49,
    "sourceName": "Electronic Dice",
    "displayName": "Electronic Dice",
    "grade": "Grade 5",
    "price": 890,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/electronic-dice.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 5 learning kit for “Electronic Dice”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 50,
    "sourceName": "Dry Wet Waste Seperator",
    "displayName": "Dry Wet Waste Separator",
    "grade": "Grade 5",
    "price": 1155,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/dry-wet-waste-seperator.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 5 learning kit for “Dry Wet Waste Seperator”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 51,
    "sourceName": "Web based Calculator (Software Project)",
    "displayName": "Web based Calculator (Software Project)",
    "grade": "Grade 5",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/web-calculator.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 5 learning kit for “Web based Calculator (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 52,
    "sourceName": "Web based Alarm (Software Project)",
    "displayName": "Web based Alarm (Software Project)",
    "grade": "Grade 5",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/web-alarm.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 5 learning kit for “Web based Alarm (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 53,
    "sourceName": "Smart Parking",
    "displayName": "Smart Parking",
    "grade": "Grade 6",
    "price": 1600,
    "threeDPrice": 1945,
    "category": "Electronics",
    "image": "/catalogue/projects/smart-parking.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 6 learning kit for “Smart Parking”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 54,
    "sourceName": "Obstacle Avoiding RoboCar",
    "displayName": "Obstacle Avoiding RoboCar",
    "grade": "Grade 6",
    "price": 2450,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/obstacle-avoiding-car.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 6 learning kit for “Obstacle Avoiding RoboCar”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 55,
    "sourceName": "Auto Fire Extinguisher (Arduino)",
    "displayName": "Auto Fire Extinguisher (Arduino)",
    "grade": "Grade 6",
    "price": 1050,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/automatic-fire-extinguisher.jpg",
    "difficulty": "Advanced",
    "description": "A hands-on grade 6 learning kit for “Auto Fire Extinguisher (Arduino)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1001,
        "name": "Arduino UNO dip",
        "quantity": 1,
        "unitPrice": 515
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 56,
    "sourceName": "Color seperator (Software Project)",
    "displayName": "Color Separator (Software Project)",
    "grade": "Grade 6",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/color-separator.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 6 learning kit for “Color seperator (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 57,
    "sourceName": "Web based bounce ball game (Software Project)",
    "displayName": "Web based bounce ball game (Software Project)",
    "grade": "Grade 6",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/web-bounce-ball-game.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 6 learning kit for “Web based bounce ball game (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 58,
    "sourceName": "Web based Ohms Law Experiment (Software Project)",
    "displayName": "Web based Ohms Law Experiment (Software Project)",
    "grade": "Grade 6",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/ohms-law-experiment.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 6 learning kit for “Web based Ohms Law Experiment (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 59,
    "sourceName": "Centripetal Force",
    "displayName": "Centripetal Force",
    "grade": "Grade 6",
    "price": 270,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/centripetal-force.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 6 learning kit for “Centripetal Force”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 60,
    "sourceName": "Heart Beat Blinker",
    "displayName": "Heart Beat Blinker",
    "grade": "Grade 7",
    "price": 1050,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/heartbeat-blinker.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 7 learning kit for “Heart Beat Blinker”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 61,
    "sourceName": "Spy RoboCar",
    "displayName": "Spy RoboCar",
    "grade": "Grade 7",
    "price": 3500,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/bt-spy-car.jpg",
    "difficulty": "Advanced",
    "description": "A hands-on grade 7 learning kit for “Spy RoboCar”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 62,
    "sourceName": "Gesture Based LED Controls",
    "displayName": "Gesture Based LED Controls",
    "grade": "Grade 7",
    "price": 830,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/gesture-based-led-control.jpg",
    "difficulty": "Advanced",
    "description": "A hands-on grade 7 learning kit for “Gesture Based LED Controls”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 63,
    "sourceName": "Smart Medecine Reminder (Software Project)",
    "displayName": "Smart Medecine Reminder (Software Project)",
    "grade": "Grade 7",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/smart-medicine-reminder.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 7 learning kit for “Smart Medecine Reminder (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 64,
    "sourceName": "Python game ( Space Iinvadors)",
    "displayName": "Python Game (Space Invaders)",
    "grade": "Grade 7",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/python-game-space-invaders.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 7 learning kit for “Python game ( Space Iinvadors)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 65,
    "sourceName": "Snake Ladder Game using Python (Software Project)",
    "displayName": "Snake Ladder Game using Python (Software Project)",
    "grade": "Grade 7",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/snake-ladder-python.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 7 learning kit for “Snake Ladder Game using Python (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 66,
    "sourceName": "Scribble canvas (Software Project)",
    "displayName": "Scribble canvas (Software Project)",
    "grade": "Grade 7",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/scribble-canvas.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 7 learning kit for “Scribble canvas (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 67,
    "sourceName": "Realtime Enemy Tracker",
    "displayName": "Realtime Enemy Tracker",
    "grade": "Grade 8",
    "price": 1185,
    "threeDPrice": 1290,
    "category": "Electronics",
    "image": "/catalogue/projects/real-time-enemy-tracker.jpg",
    "difficulty": "Advanced",
    "description": "A hands-on grade 8 learning kit for “Realtime Enemy Tracker”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 68,
    "sourceName": "Drone",
    "displayName": "Drone",
    "grade": "Grade 8",
    "price": 18999,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/drone.jpg",
    "difficulty": "Advanced",
    "description": "A hands-on grade 8 learning kit for “Drone”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 69,
    "sourceName": "Fire Fighting Robo Vehicle",
    "displayName": "Fire Fighting Robo Vehicle",
    "grade": "Grade 8",
    "price": 4120,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/fire-fighting-robo-car.jpg",
    "difficulty": "Advanced",
    "description": "A hands-on grade 8 learning kit for “Fire Fighting Robo Vehicle”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 70,
    "sourceName": "Virtual Mouse (Software Project)",
    "displayName": "Virtual Mouse (Software Project)",
    "grade": "Grade 8",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/virtual-mouse.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 8 learning kit for “Virtual Mouse (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 71,
    "sourceName": "Web based Weather Monitoring System (Software Project)",
    "displayName": "Web based Weather Monitoring System (Software Project)",
    "grade": "Grade 8",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/web-weather-monitoring.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 8 learning kit for “Web based Weather Monitoring System (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 72,
    "sourceName": "Super Mario Using Block Coding (Software Project)",
    "displayName": "Super Mario Using Block Coding (Software Project)",
    "grade": "Grade 8",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/super-mario-block-coding.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 8 learning kit for “Super Mario Using Block Coding (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 73,
    "sourceName": "Arduino Based Stone Paper Scissor",
    "displayName": "Arduino Based Stone Paper Scissor",
    "grade": "Grade 9",
    "price": 1450,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/stone-paper-scissor.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 9 learning kit for “Arduino Based Stone Paper Scissor”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1001,
        "name": "Arduino UNO dip",
        "quantity": 1,
        "unitPrice": 515
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 74,
    "sourceName": "OTTO BOT",
    "displayName": "OTTO BOT",
    "grade": "Grade 9",
    "price": 2800,
    "threeDPrice": 3305,
    "category": "Robotics",
    "image": "/catalogue/projects/otto-bot.jpg",
    "difficulty": "Advanced",
    "description": "A hands-on grade 9 learning kit for “OTTO BOT”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 75,
    "sourceName": "Smart Trolly",
    "displayName": "Smart Trolley",
    "grade": "Grade 9",
    "price": 2450,
    "threeDPrice": null,
    "category": "Electronics",
    "image": "/catalogue/projects/smart-trolley.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 9 learning kit for “Smart Trolly”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  },
  {
    "id": 76,
    "sourceName": "Gesture Based Drawing (Software Project)",
    "displayName": "Gesture Based Drawing (Software Project)",
    "grade": "Grade 9",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/gesture-based-drawing.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 9 learning kit for “Gesture Based Drawing (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 77,
    "sourceName": "Face Detected Attendance Software (Software Project)",
    "displayName": "Face Detected Attendance Software (Software Project)",
    "grade": "Grade 9",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/face-detected-attendance.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 9 learning kit for “Face Detected Attendance Software (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 78,
    "sourceName": "Block Code Game (Software Project)",
    "displayName": "Block Code Game (Software Project)",
    "grade": "Grade 9",
    "price": null,
    "threeDPrice": null,
    "category": "Software",
    "image": "/catalogue/projects/block-code-game.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 9 learning kit for “Block Code Game (Software Project)”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "Enquiry Only"
  },
  {
    "id": 79,
    "sourceName": "BOT STEM Learning Kit For IOT, AI, ML",
    "displayName": "BOT STEM Learning Kit For IOT, AI, ML",
    "grade": "Grade 10–12",
    "price": 1649,
    "threeDPrice": null,
    "category": "Robotics",
    "image": "/catalogue/projects/bot-stem-kit.jpg",
    "difficulty": "Intermediate",
    "description": "A hands-on grade 10–12 learning kit for “BOT STEM Learning Kit For IOT, AI, ML”. Students assemble the circuit and mechanism, observe the working principle, and connect the experiment to a real-world application.",
    "workingPrinciple": "The kit demonstrates how an input (sensor, switch, light or motion) is processed by the control circuit to drive an output such as a motor, LED, buzzer or display. Students learn the complete input → process → output chain through direct observation.",
    "learningOutcomes": [
      "Understand the underlying scientific or electronic principle",
      "Assemble and wire a working circuit safely",
      "Identify components and explain their roles",
      "Observe, test and troubleshoot a working prototype",
      "Connect classroom concepts to a real-world application"
    ],
    "features": [
      "Hands-on assembly with reusable learning components",
      "Grade-appropriate guided experiment",
      "Real-world application context",
      "Suggested component list for planning (verify before purchase)",
      "Teacher and student friendly documentation"
    ],
    "suggestedComponents": [
      {
        "componentId": 1022,
        "name": "Red led",
        "quantity": 1,
        "unitPrice": 4
      },
      {
        "componentId": 1044,
        "name": "Jumper M-M 40 wire strip",
        "quantity": 1,
        "unitPrice": 75
      },
      {
        "componentId": 1039,
        "name": "9V Battery HIW",
        "quantity": 1,
        "unitPrice": 25
      }
    ],
    "bomVerified": false,
    "availability": "In Stock"
  }
]
export const componentProducts: ComponentProduct[] = [
  {
    "id": 1001,
    "name": "Arduino UNO dip",
    "category": "Microcontrollers",
    "price": 515,
    "description": "Arduino UNO dip — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/arduino-uno-dip-1001-v1.jpg",
    "images": ["/catalogue/components/arduino-uno-dip-1001-v1.jpg", "/catalogue/components/arduino-uno-dip-1001-v2.jpg", "/catalogue/components/arduino-uno-dip-1001-v3.jpg"]
  },
  {
    "id": 1002,
    "name": "Arduino Nano solder",
    "category": "Microcontrollers",
    "price": 300,
    "description": "Arduino Nano solder — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/arduino-nano-solder-1002-v1.jpg",
    "images": ["/catalogue/components/arduino-nano-solder-1002-v1.jpg", "/catalogue/components/arduino-nano-solder-1002-v2.jpg", "/catalogue/components/arduino-nano-solder-1002-v3.jpg"]
  },
  {
    "id": 1003,
    "name": "Arduino UNO Cable 50cm",
    "category": "Microcontrollers",
    "price": 60,
    "description": "Arduino UNO Cable 50cm — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/arduino-uno-cable-50cm-1003-v1.jpg",
    "images": ["/catalogue/components/arduino-uno-cable-50cm-1003-v1.jpg", "/catalogue/components/arduino-uno-cable-50cm-1003-v2.jpg", "/catalogue/components/arduino-uno-cable-50cm-1003-v3.jpg"]
  },
  {
    "id": 1004,
    "name": "Arduino Nano Cable 30 cm",
    "category": "Microcontrollers",
    "price": 60,
    "description": "Arduino Nano Cable 30 cm — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/arduino-nano-cable-30-cm-1004-v1.jpg",
    "images": ["/catalogue/components/arduino-nano-cable-30-cm-1004-v1.jpg", "/catalogue/components/arduino-nano-cable-30-cm-1004-v2.jpg", "/catalogue/components/arduino-nano-cable-30-cm-1004-v3.jpg"]
  },
  {
    "id": 1005,
    "name": "ESP32with CAM",
    "category": "Microcontrollers",
    "price": 825,
    "description": "ESP32with CAM — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/esp32with-cam-1005-v1.jpg",
    "images": ["/catalogue/components/esp32with-cam-1005-v1.jpg", "/catalogue/components/esp32with-cam-1005-v2.jpg", "/catalogue/components/esp32with-cam-1005-v3.jpg"]
  },
  {
    "id": 1006,
    "name": "ESP32 Programming Board cam base",
    "category": "Microcontrollers",
    "price": 220,
    "description": "ESP32 Programming Board cam base — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/esp32-programming-board-cam-base-1006-v1.jpg",
    "images": ["/catalogue/components/esp32-programming-board-cam-base-1006-v1.jpg", "/catalogue/components/esp32-programming-board-cam-base-1006-v2.jpg", "/catalogue/components/esp32-programming-board-cam-base-1006-v3.jpg"]
  },
  {
    "id": 1007,
    "name": "ESP32 Programming Cable",
    "category": "Microcontrollers",
    "price": 80,
    "description": "ESP32 Programming Cable — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/esp32-programming-cable-1007-v1.jpg",
    "images": ["/catalogue/components/esp32-programming-cable-1007-v1.jpg", "/catalogue/components/esp32-programming-cable-1007-v2.jpg", "/catalogue/components/esp32-programming-cable-1007-v3.jpg"]
  },
  {
    "id": 1008,
    "name": "Arduino Nano Expansion Board",
    "category": "Microcontrollers",
    "price": 150,
    "description": "Arduino Nano Expansion Board — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/arduino-nano-expansion-board-1008-v1.jpg",
    "images": ["/catalogue/components/arduino-nano-expansion-board-1008-v1.jpg", "/catalogue/components/arduino-nano-expansion-board-1008-v2.jpg", "/catalogue/components/arduino-nano-expansion-board-1008-v3.jpg"]
  },
  {
    "id": 1009,
    "name": "L293D Motor Driver Shield",
    "category": "Motors and Wheels",
    "price": 240,
    "description": "L293D Motor Driver Shield — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/l293d-motor-driver-shield-1009-v1.jpg",
    "images": ["/catalogue/components/l293d-motor-driver-shield-1009-v1.jpg", "/catalogue/components/l293d-motor-driver-shield-1009-v2.jpg", "/catalogue/components/l293d-motor-driver-shield-1009-v3.jpg"]
  },
  {
    "id": 1010,
    "name": "4WD made in india",
    "category": "Chassis",
    "price": 680,
    "description": "4WD made in india — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/4wd-made-in-india-1010-v1.jpg",
    "images": ["/catalogue/components/4wd-made-in-india-1010-v1.jpg", "/catalogue/components/4wd-made-in-india-1010-v2.jpg", "/catalogue/components/4wd-made-in-india-1010-v3.jpg"]
  },
  {
    "id": 1011,
    "name": "2WD",
    "category": "Chassis",
    "price": 400,
    "description": "2WD — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/2wd-1011-v1.jpg",
    "images": ["/catalogue/components/2wd-1011-v1.jpg", "/catalogue/components/2wd-1011-v2.jpg", "/catalogue/components/2wd-1011-v3.jpg"]
  },
  {
    "id": 1012,
    "name": "Soil Moisture Sensor",
    "category": "Sensors",
    "price": 55,
    "description": "Soil Moisture Sensor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/soil-moisture-sensor-1012-v1.jpg",
    "images": ["/catalogue/components/soil-moisture-sensor-1012-v1.jpg", "/catalogue/components/soil-moisture-sensor-1012-v2.jpg", "/catalogue/components/soil-moisture-sensor-1012-v3.jpg"]
  },
  {
    "id": 1013,
    "name": "Rain Sensor",
    "category": "Sensors",
    "price": 60,
    "description": "Rain Sensor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/rain-sensor-1013-v1.jpg",
    "images": ["/catalogue/components/rain-sensor-1013-v1.jpg", "/catalogue/components/rain-sensor-1013-v2.jpg", "/catalogue/components/rain-sensor-1013-v3.jpg"]
  },
  {
    "id": 1014,
    "name": "PIR Sensor",
    "category": "Sensors",
    "price": 110,
    "description": "PIR Sensor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/pir-sensor-1014-v1.jpg",
    "images": ["/catalogue/components/pir-sensor-1014-v1.jpg", "/catalogue/components/pir-sensor-1014-v2.jpg", "/catalogue/components/pir-sensor-1014-v3.jpg"]
  },
  {
    "id": 1015,
    "name": "IR Sensor",
    "category": "Sensors",
    "price": 45,
    "description": "IR Sensor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/ir-sensor-1015-v1.jpg",
    "images": ["/catalogue/components/ir-sensor-1015-v1.jpg", "/catalogue/components/ir-sensor-1015-v2.jpg", "/catalogue/components/ir-sensor-1015-v3.jpg"]
  },
  {
    "id": 1016,
    "name": "LDR Sensor 5mm",
    "category": "Sensors",
    "price": 8,
    "description": "LDR Sensor 5mm — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/ldr-sensor-5mm-1016-v1.jpg",
    "images": ["/catalogue/components/ldr-sensor-5mm-1016-v1.jpg", "/catalogue/components/ldr-sensor-5mm-1016-v2.jpg", "/catalogue/components/ldr-sensor-5mm-1016-v3.jpg"]
  },
  {
    "id": 1017,
    "name": "LDR Module",
    "category": "Other Electronic Components",
    "price": 40,
    "description": "LDR Module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/ldr-module-1017-v1.jpg",
    "images": ["/catalogue/components/ldr-module-1017-v1.jpg", "/catalogue/components/ldr-module-1017-v2.jpg", "/catalogue/components/ldr-module-1017-v3.jpg"]
  },
  {
    "id": 1018,
    "name": "Ultrasonic Sensor",
    "category": "Sensors",
    "price": 120,
    "description": "Ultrasonic Sensor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/ultrasonic-sensor-1018-v1.jpg",
    "images": ["/catalogue/components/ultrasonic-sensor-1018-v1.jpg", "/catalogue/components/ultrasonic-sensor-1018-v2.jpg", "/catalogue/components/ultrasonic-sensor-1018-v3.jpg"]
  },
  {
    "id": 1019,
    "name": "Flame Sensor",
    "category": "Sensors",
    "price": 50,
    "description": "Flame Sensor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/flame-sensor-1019-v1.jpg",
    "images": ["/catalogue/components/flame-sensor-1019-v1.jpg", "/catalogue/components/flame-sensor-1019-v2.jpg", "/catalogue/components/flame-sensor-1019-v3.jpg"]
  },
  {
    "id": 1020,
    "name": "RFID Reader & Tag",
    "category": "Sensors",
    "price": 100,
    "description": "RFID Reader & Tag — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/rfid-reader-tag-1020-v1.jpg",
    "images": ["/catalogue/components/rfid-reader-tag-1020-v1.jpg", "/catalogue/components/rfid-reader-tag-1020-v2.jpg", "/catalogue/components/rfid-reader-tag-1020-v3.jpg"]
  },
  {
    "id": 1021,
    "name": "Lazer Dot Diode",
    "category": "Sensors",
    "price": 45,
    "description": "Lazer Dot Diode — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/lazer-dot-diode-1021-v1.jpg",
    "images": ["/catalogue/components/lazer-dot-diode-1021-v1.jpg", "/catalogue/components/lazer-dot-diode-1021-v2.jpg", "/catalogue/components/lazer-dot-diode-1021-v3.jpg"]
  },
  {
    "id": 1022,
    "name": "Red led",
    "category": "LEDs",
    "price": 4,
    "description": "Red led — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/red-led-1022-v1.jpg",
    "images": ["/catalogue/components/red-led-1022-v1.jpg", "/catalogue/components/red-led-1022-v2.jpg", "/catalogue/components/red-led-1022-v3.jpg"]
  },
  {
    "id": 1023,
    "name": "Yellow",
    "category": "Other Electronic Components",
    "price": 4,
    "description": "Yellow — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/yellow-1023-v1.jpg",
    "images": ["/catalogue/components/yellow-1023-v1.jpg", "/catalogue/components/yellow-1023-v2.jpg", "/catalogue/components/yellow-1023-v3.jpg"]
  },
  {
    "id": 1024,
    "name": "Green",
    "category": "Other Electronic Components",
    "price": 4,
    "description": "Green — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/green-1024-v1.jpg",
    "images": ["/catalogue/components/green-1024-v1.jpg", "/catalogue/components/green-1024-v2.jpg", "/catalogue/components/green-1024-v3.jpg"]
  },
  {
    "id": 1025,
    "name": "White",
    "category": "Other Electronic Components",
    "price": 4,
    "description": "White — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/white-1025-v1.jpg",
    "images": ["/catalogue/components/white-1025-v1.jpg", "/catalogue/components/white-1025-v2.jpg", "/catalogue/components/white-1025-v3.jpg"]
  },
  {
    "id": 1026,
    "name": "Blue",
    "category": "Other Electronic Components",
    "price": 4,
    "description": "Blue — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/blue-1026-v1.jpg",
    "images": ["/catalogue/components/blue-1026-v1.jpg", "/catalogue/components/blue-1026-v2.jpg", "/catalogue/components/blue-1026-v3.jpg"]
  },
  {
    "id": 1027,
    "name": "10mm white LED",
    "category": "LEDs",
    "price": 12,
    "description": "10mm white LED — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/10mm-white-led-1027-v1.jpg",
    "images": ["/catalogue/components/10mm-white-led-1027-v1.jpg", "/catalogue/components/10mm-white-led-1027-v2.jpg", "/catalogue/components/10mm-white-led-1027-v3.jpg"]
  },
  {
    "id": 1028,
    "name": "BC547 Transistor",
    "category": "Resistors",
    "price": 10,
    "description": "BC547 Transistor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/bc547-transistor-1028-v1.jpg",
    "images": ["/catalogue/components/bc547-transistor-1028-v1.jpg", "/catalogue/components/bc547-transistor-1028-v2.jpg", "/catalogue/components/bc547-transistor-1028-v3.jpg"]
  },
  {
    "id": 1029,
    "name": "1k 1 W ohm resistor",
    "category": "Resistors",
    "price": 5,
    "description": "1k 1 W ohm resistor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/1k-1-w-ohm-resistor-1029-v1.jpg",
    "images": ["/catalogue/components/1k-1-w-ohm-resistor-1029-v1.jpg", "/catalogue/components/1k-1-w-ohm-resistor-1029-v2.jpg", "/catalogue/components/1k-1-w-ohm-resistor-1029-v3.jpg"]
  },
  {
    "id": 1030,
    "name": "2.2kohm Resistor",
    "category": "Resistors",
    "price": 5,
    "description": "2.2kohm Resistor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/2-2kohm-resistor-1030-v1.jpg",
    "images": ["/catalogue/components/2-2kohm-resistor-1030-v1.jpg", "/catalogue/components/2-2kohm-resistor-1030-v2.jpg", "/catalogue/components/2-2kohm-resistor-1030-v3.jpg"]
  },
  {
    "id": 1031,
    "name": "290 ohm Resistor",
    "category": "Resistors",
    "price": 5,
    "description": "290 ohm Resistor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/290-ohm-resistor-1031-v1.jpg",
    "images": ["/catalogue/components/290-ohm-resistor-1031-v1.jpg", "/catalogue/components/290-ohm-resistor-1031-v2.jpg", "/catalogue/components/290-ohm-resistor-1031-v3.jpg"]
  },
  {
    "id": 1032,
    "name": "10k ohm Resitor 1/4 W",
    "category": "Other Electronic Components",
    "price": 5,
    "description": "10k ohm Resitor 1/4 W — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/10k-ohm-resitor-1-4-w-1032-v1.jpg",
    "images": ["/catalogue/components/10k-ohm-resitor-1-4-w-1032-v1.jpg", "/catalogue/components/10k-ohm-resitor-1-4-w-1032-v2.jpg", "/catalogue/components/10k-ohm-resitor-1-4-w-1032-v3.jpg"]
  },
  {
    "id": 1033,
    "name": "Li-Ion Battery Double cell holder with on/off switch",
    "category": "Batteries, Holders and Chargers",
    "price": 145,
    "description": "Li-Ion Battery Double cell holder with on/off switch — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/li-ion-battery-double-cell-holder-with-on-off-switch-1033-v1.jpg",
    "images": ["/catalogue/components/li-ion-battery-double-cell-holder-with-on-off-switch-1033-v1.jpg", "/catalogue/components/li-ion-battery-double-cell-holder-with-on-off-switch-1033-v2.jpg", "/catalogue/components/li-ion-battery-double-cell-holder-with-on-off-switch-1033-v3.jpg"]
  },
  {
    "id": 1034,
    "name": "18560 Li-Ion Cell Charger Single",
    "category": "Batteries, Holders and Chargers",
    "price": 110,
    "description": "18560 Li-Ion Cell Charger Single — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/18560-li-ion-cell-charger-single-1034-v1.jpg",
    "images": ["/catalogue/components/18560-li-ion-cell-charger-single-1034-v1.jpg", "/catalogue/components/18560-li-ion-cell-charger-single-1034-v2.jpg", "/catalogue/components/18560-li-ion-cell-charger-single-1034-v3.jpg"]
  },
  {
    "id": 1035,
    "name": "DC Jack 9V Batter Clip",
    "category": "Batteries, Holders and Chargers",
    "price": 30,
    "description": "DC Jack 9V Batter Clip — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/dc-jack-9v-batter-clip-1035-v1.jpg",
    "images": ["/catalogue/components/dc-jack-9v-batter-clip-1035-v1.jpg", "/catalogue/components/dc-jack-9v-batter-clip-1035-v2.jpg", "/catalogue/components/dc-jack-9v-batter-clip-1035-v3.jpg"]
  },
  {
    "id": 1036,
    "name": "18650 Li-ion Cell 2200mah",
    "category": "Other Electronic Components",
    "price": 75,
    "description": "18650 Li-ion Cell 2200mah — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/18650-li-ion-cell-2200mah-1036-v1.jpg",
    "images": ["/catalogue/components/18650-li-ion-cell-2200mah-1036-v1.jpg", "/catalogue/components/18650-li-ion-cell-2200mah-1036-v2.jpg", "/catalogue/components/18650-li-ion-cell-2200mah-1036-v3.jpg"]
  },
  {
    "id": 1037,
    "name": "18650 Li-Ion Single Cell Holder",
    "category": "Batteries, Holders and Chargers",
    "price": 40,
    "description": "18650 Li-Ion Single Cell Holder — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/18650-li-ion-single-cell-holder-1037-v1.jpg",
    "images": ["/catalogue/components/18650-li-ion-single-cell-holder-1037-v1.jpg", "/catalogue/components/18650-li-ion-single-cell-holder-1037-v2.jpg", "/catalogue/components/18650-li-ion-single-cell-holder-1037-v3.jpg"]
  },
  {
    "id": 1038,
    "name": "Battery Clip",
    "category": "Batteries, Holders and Chargers",
    "price": 15,
    "description": "Battery Clip — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/battery-clip-1038-v1.jpg",
    "images": ["/catalogue/components/battery-clip-1038-v1.jpg", "/catalogue/components/battery-clip-1038-v2.jpg", "/catalogue/components/battery-clip-1038-v3.jpg"]
  },
  {
    "id": 1039,
    "name": "9V Battery HIW",
    "category": "Batteries, Holders and Chargers",
    "price": 25,
    "description": "9V Battery HIW — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/9v-battery-hiw-1039-v1.jpg",
    "images": ["/catalogue/components/9v-battery-hiw-1039-v1.jpg", "/catalogue/components/9v-battery-hiw-1039-v2.jpg", "/catalogue/components/9v-battery-hiw-1039-v3.jpg"]
  },
  {
    "id": 1040,
    "name": "18560 Li-Ion Cell Double Holder",
    "category": "Other Electronic Components",
    "price": 50,
    "description": "18560 Li-Ion Cell Double Holder — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/18560-li-ion-cell-double-holder-1040-v1.jpg",
    "images": ["/catalogue/components/18560-li-ion-cell-double-holder-1040-v1.jpg", "/catalogue/components/18560-li-ion-cell-double-holder-1040-v2.jpg", "/catalogue/components/18560-li-ion-cell-double-holder-1040-v3.jpg"]
  },
  {
    "id": 1041,
    "name": "AA Cell",
    "category": "Batteries, Holders and Chargers",
    "price": 19,
    "description": "AA Cell — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/aa-cell-1041-v1.jpg",
    "images": ["/catalogue/components/aa-cell-1041-v1.jpg", "/catalogue/components/aa-cell-1041-v2.jpg", "/catalogue/components/aa-cell-1041-v3.jpg"]
  },
  {
    "id": 1042,
    "name": "AA Cell Holder (2 cell)",
    "category": "Batteries, Holders and Chargers",
    "price": 35,
    "description": "AA Cell Holder (2 cell) — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/aa-cell-holder-2-cell-1042-v1.jpg",
    "images": ["/catalogue/components/aa-cell-holder-2-cell-1042-v1.jpg", "/catalogue/components/aa-cell-holder-2-cell-1042-v2.jpg", "/catalogue/components/aa-cell-holder-2-cell-1042-v3.jpg"]
  },
  {
    "id": 1043,
    "name": "AA Cell Holder (4 cell)",
    "category": "Batteries, Holders and Chargers",
    "price": 45,
    "description": "AA Cell Holder (4 cell) — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/aa-cell-holder-4-cell-1043-v1.jpg",
    "images": ["/catalogue/components/aa-cell-holder-4-cell-1043-v1.jpg", "/catalogue/components/aa-cell-holder-4-cell-1043-v2.jpg", "/catalogue/components/aa-cell-holder-4-cell-1043-v3.jpg"]
  },
  {
    "id": 1044,
    "name": "Jumper M-M 40 wire strip",
    "category": "Jumper Wires",
    "price": 75,
    "description": "Jumper M-M 40 wire strip — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/jumper-m-m-40-wire-strip-1044-v1.jpg",
    "images": ["/catalogue/components/jumper-m-m-40-wire-strip-1044-v1.jpg", "/catalogue/components/jumper-m-m-40-wire-strip-1044-v2.jpg", "/catalogue/components/jumper-m-m-40-wire-strip-1044-v3.jpg"]
  },
  {
    "id": 1045,
    "name": "Jumper Wire M-F 40 wire strip",
    "category": "Jumper Wires",
    "price": 75,
    "description": "Jumper Wire M-F 40 wire strip — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/jumper-wire-m-f-40-wire-strip-1045-v1.jpg",
    "images": ["/catalogue/components/jumper-wire-m-f-40-wire-strip-1045-v1.jpg", "/catalogue/components/jumper-wire-m-f-40-wire-strip-1045-v2.jpg", "/catalogue/components/jumper-wire-m-f-40-wire-strip-1045-v3.jpg"]
  },
  {
    "id": 1046,
    "name": "Jumper Wire F-F 40 wire strip",
    "category": "Jumper Wires",
    "price": 75,
    "description": "Jumper Wire F-F 40 wire strip — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/jumper-wire-f-f-40-wire-strip-1046-v1.jpg",
    "images": ["/catalogue/components/jumper-wire-f-f-40-wire-strip-1046-v1.jpg", "/catalogue/components/jumper-wire-f-f-40-wire-strip-1046-v2.jpg", "/catalogue/components/jumper-wire-f-f-40-wire-strip-1046-v3.jpg"]
  },
  {
    "id": 1047,
    "name": "Pair Cable - 1 Meter",
    "category": "Jumper Wires",
    "price": 20,
    "description": "Pair Cable - 1 Meter — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/pair-cable-1-meter-1047-v1.jpg",
    "images": ["/catalogue/components/pair-cable-1-meter-1047-v1.jpg", "/catalogue/components/pair-cable-1-meter-1047-v2.jpg", "/catalogue/components/pair-cable-1-meter-1047-v3.jpg"]
  },
  {
    "id": 1048,
    "name": "On/Off big",
    "category": "Other Electronic Components",
    "price": 15,
    "description": "On/Off big — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/on-off-big-1048-v1.jpg",
    "images": ["/catalogue/components/on-off-big-1048-v1.jpg", "/catalogue/components/on-off-big-1048-v2.jpg", "/catalogue/components/on-off-big-1048-v3.jpg"]
  },
  {
    "id": 1049,
    "name": "Push Switch",
    "category": "Buttons and Connectors",
    "price": 30,
    "description": "Push Switch — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/push-switch-1049-v1.jpg",
    "images": ["/catalogue/components/push-switch-1049-v1.jpg", "/catalogue/components/push-switch-1049-v2.jpg", "/catalogue/components/push-switch-1049-v3.jpg"]
  },
  {
    "id": 1050,
    "name": "Ac Joint Connector Clip",
    "category": "Buttons and Connectors",
    "price": 27,
    "description": "Ac Joint Connector Clip — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/ac-joint-connector-clip-1050-v1.jpg",
    "images": ["/catalogue/components/ac-joint-connector-clip-1050-v1.jpg", "/catalogue/components/ac-joint-connector-clip-1050-v2.jpg", "/catalogue/components/ac-joint-connector-clip-1050-v3.jpg"]
  },
  {
    "id": 1051,
    "name": "Breadbaord 400 pts",
    "category": "Other Electronic Components",
    "price": 75,
    "description": "Breadbaord 400 pts — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/breadbaord-400-pts-1051-v1.jpg",
    "images": ["/catalogue/components/breadbaord-400-pts-1051-v1.jpg", "/catalogue/components/breadbaord-400-pts-1051-v2.jpg", "/catalogue/components/breadbaord-400-pts-1051-v3.jpg"]
  },
  {
    "id": 1052,
    "name": "Breadbaord 800 pts",
    "category": "Other Electronic Components",
    "price": 100,
    "description": "Breadbaord 800 pts — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/breadbaord-800-pts-1052-v1.jpg",
    "images": ["/catalogue/components/breadbaord-800-pts-1052-v1.jpg", "/catalogue/components/breadbaord-800-pts-1052-v2.jpg", "/catalogue/components/breadbaord-800-pts-1052-v3.jpg"]
  },
  {
    "id": 1053,
    "name": "Buzzer 5V Active",
    "category": "Active Components",
    "price": 25,
    "description": "Buzzer 5V Active — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/buzzer-5v-active-1053-v1.jpg",
    "images": ["/catalogue/components/buzzer-5v-active-1053-v1.jpg", "/catalogue/components/buzzer-5v-active-1053-v2.jpg", "/catalogue/components/buzzer-5v-active-1053-v3.jpg"]
  },
  {
    "id": 1054,
    "name": "5V Single Channel Relay Module",
    "category": "Active Components",
    "price": 65,
    "description": "5V Single Channel Relay Module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/5v-single-channel-relay-module-1054-v1.jpg",
    "images": ["/catalogue/components/5v-single-channel-relay-module-1054-v1.jpg", "/catalogue/components/5v-single-channel-relay-module-1054-v2.jpg", "/catalogue/components/5v-single-channel-relay-module-1054-v3.jpg"]
  },
  {
    "id": 1055,
    "name": "DC Motor",
    "category": "Motors and Wheels",
    "price": 30,
    "description": "DC Motor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/dc-motor-1055-v1.jpg",
    "images": ["/catalogue/components/dc-motor-1055-v1.jpg", "/catalogue/components/dc-motor-1055-v2.jpg", "/catalogue/components/dc-motor-1055-v3.jpg"]
  },
  {
    "id": 1056,
    "name": "BO Motor",
    "category": "Motors and Wheels",
    "price": 75,
    "description": "BO Motor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/bo-motor-1056-v1.jpg",
    "images": ["/catalogue/components/bo-motor-1056-v1.jpg", "/catalogue/components/bo-motor-1056-v2.jpg", "/catalogue/components/bo-motor-1056-v3.jpg"]
  },
  {
    "id": 1057,
    "name": "BO Motor Wheels 65mm",
    "category": "Motors and Wheels",
    "price": 25,
    "description": "BO Motor Wheels 65mm — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/bo-motor-wheels-65mm-1057-v1.jpg",
    "images": ["/catalogue/components/bo-motor-wheels-65mm-1057-v1.jpg", "/catalogue/components/bo-motor-wheels-65mm-1057-v2.jpg", "/catalogue/components/bo-motor-wheels-65mm-1057-v3.jpg"]
  },
  {
    "id": 1058,
    "name": "old Solar Plate 6V smallSmall solar panel 70*70",
    "category": "Power Supply",
    "price": 50,
    "description": "old Solar Plate 6V smallSmall solar panel 70*70 — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/old-solar-plate-6v-smallsmall-solar-panel-70-70-1058-v1.jpg",
    "images": ["/catalogue/components/old-solar-plate-6v-smallsmall-solar-panel-70-70-1058-v1.jpg", "/catalogue/components/old-solar-plate-6v-smallsmall-solar-panel-70-70-1058-v2.jpg", "/catalogue/components/old-solar-plate-6v-smallsmall-solar-panel-70-70-1058-v3.jpg"]
  },
  {
    "id": 1059,
    "name": "1W Speaker",
    "category": "Active Components",
    "price": 37,
    "description": "1W Speaker — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/1w-speaker-1059-v1.jpg",
    "images": ["/catalogue/components/1w-speaker-1059-v1.jpg", "/catalogue/components/1w-speaker-1059-v2.jpg", "/catalogue/components/1w-speaker-1059-v3.jpg"]
  },
  {
    "id": 1060,
    "name": "PAM 8403 Audio Amplifier",
    "category": "Active Components",
    "price": 60,
    "description": "PAM 8403 Audio Amplifier — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/pam-8403-audio-amplifier-1060-v1.jpg",
    "images": ["/catalogue/components/pam-8403-audio-amplifier-1060-v1.jpg", "/catalogue/components/pam-8403-audio-amplifier-1060-v2.jpg", "/catalogue/components/pam-8403-audio-amplifier-1060-v3.jpg"]
  },
  {
    "id": 1061,
    "name": "AUX Cable",
    "category": "Other Electronic Components",
    "price": 65,
    "description": "AUX Cable — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/aux-cable-1061-v1.jpg",
    "images": ["/catalogue/components/aux-cable-1061-v1.jpg", "/catalogue/components/aux-cable-1061-v2.jpg", "/catalogue/components/aux-cable-1061-v3.jpg"]
  },
  {
    "id": 1062,
    "name": "SG90 Servo Motor",
    "category": "Motors and Wheels",
    "price": 125,
    "description": "SG90 Servo Motor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/sg90-servo-motor-1062-v1.jpg",
    "images": ["/catalogue/components/sg90-servo-motor-1062-v1.jpg", "/catalogue/components/sg90-servo-motor-1062-v2.jpg", "/catalogue/components/sg90-servo-motor-1062-v3.jpg"]
  },
  {
    "id": 1063,
    "name": "Ultrasonic Sensor Holder",
    "category": "Sensors",
    "price": 30,
    "description": "Ultrasonic Sensor Holder — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/ultrasonic-sensor-holder-1063-v1.jpg",
    "images": ["/catalogue/components/ultrasonic-sensor-holder-1063-v1.jpg", "/catalogue/components/ultrasonic-sensor-holder-1063-v2.jpg", "/catalogue/components/ultrasonic-sensor-holder-1063-v3.jpg"]
  },
  {
    "id": 1064,
    "name": "9V Water Pump + Pipe (15cm)",
    "category": "Motors and Wheels",
    "price": 80,
    "description": "9V Water Pump + Pipe (15cm) — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/9v-water-pump-pipe-15cm-1064-v1.jpg",
    "images": ["/catalogue/components/9v-water-pump-pipe-15cm-1064-v1.jpg", "/catalogue/components/9v-water-pump-pipe-15cm-1064-v2.jpg", "/catalogue/components/9v-water-pump-pipe-15cm-1064-v3.jpg"]
  },
  {
    "id": 1065,
    "name": "3 wing Propeller",
    "category": "Motors and Wheels",
    "price": 20,
    "description": "3 wing Propeller — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/3-wing-propeller-1065-v1.jpg",
    "images": ["/catalogue/components/3-wing-propeller-1065-v1.jpg", "/catalogue/components/3-wing-propeller-1065-v2.jpg", "/catalogue/components/3-wing-propeller-1065-v3.jpg"]
  },
  {
    "id": 1066,
    "name": "HC-06 Bluetooth Module",
    "category": "Communication Modules",
    "price": 400,
    "description": "HC-06 Bluetooth Module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/hc-06-bluetooth-module-1066-v1.jpg",
    "images": ["/catalogue/components/hc-06-bluetooth-module-1066-v1.jpg", "/catalogue/components/hc-06-bluetooth-module-1066-v2.jpg", "/catalogue/components/hc-06-bluetooth-module-1066-v3.jpg"]
  },
  {
    "id": 1067,
    "name": "sound speaker mini",
    "category": "Active Components",
    "price": 300,
    "description": "sound speaker mini — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/sound-speaker-mini-1067-v1.jpg",
    "images": ["/catalogue/components/sound-speaker-mini-1067-v1.jpg", "/catalogue/components/sound-speaker-mini-1067-v2.jpg", "/catalogue/components/sound-speaker-mini-1067-v3.jpg"]
  },
  {
    "id": 1068,
    "name": "5V Lithiuim charging module",
    "category": "Other Electronic Components",
    "price": 55,
    "description": "5V Lithiuim charging module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/5v-lithiuim-charging-module-1068-v1.jpg",
    "images": ["/catalogue/components/5v-lithiuim-charging-module-1068-v1.jpg", "/catalogue/components/5v-lithiuim-charging-module-1068-v2.jpg", "/catalogue/components/5v-lithiuim-charging-module-1068-v3.jpg"]
  },
  {
    "id": 1069,
    "name": "HC05 Bluetooth Module",
    "category": "Communication Modules",
    "price": 335,
    "description": "HC05 Bluetooth Module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/hc05-bluetooth-module-1069-v1.jpg",
    "images": ["/catalogue/components/hc05-bluetooth-module-1069-v1.jpg", "/catalogue/components/hc05-bluetooth-module-1069-v2.jpg", "/catalogue/components/hc05-bluetooth-module-1069-v3.jpg"]
  },
  {
    "id": 1070,
    "name": "PCA9685 16-Channel 12-Bit PWM/Servo Driver I2C Interface",
    "category": "Motors and Wheels",
    "price": 355,
    "description": "PCA9685 16-Channel 12-Bit PWM/Servo Driver I2C Interface — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/pca9685-16-channel-12-bit-pwm-servo-driver-i2c-interface-1070-v1.jpg",
    "images": ["/catalogue/components/pca9685-16-channel-12-bit-pwm-servo-driver-i2c-interface-1070-v1.jpg", "/catalogue/components/pca9685-16-channel-12-bit-pwm-servo-driver-i2c-interface-1070-v2.jpg", "/catalogue/components/pca9685-16-channel-12-bit-pwm-servo-driver-i2c-interface-1070-v3.jpg"]
  },
  {
    "id": 1071,
    "name": "uno cable 1.5M",
    "category": "Other Electronic Components",
    "price": 75,
    "description": "uno cable 1.5M — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/uno-cable-1-5m-1071-v1.jpg",
    "images": ["/catalogue/components/uno-cable-1-5m-1071-v1.jpg", "/catalogue/components/uno-cable-1-5m-1071-v2.jpg", "/catalogue/components/uno-cable-1-5m-1071-v3.jpg"]
  },
  {
    "id": 1072,
    "name": "L298N Motor Driver",
    "category": "Motors and Wheels",
    "price": 210,
    "description": "L298N Motor Driver — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/l298n-motor-driver-1072-v1.jpg",
    "images": ["/catalogue/components/l298n-motor-driver-1072-v1.jpg", "/catalogue/components/l298n-motor-driver-1072-v2.jpg", "/catalogue/components/l298n-motor-driver-1072-v3.jpg"]
  },
  {
    "id": 1073,
    "name": "Touch sensor red",
    "category": "Sensors",
    "price": 25,
    "description": "Touch sensor red — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/touch-sensor-red-1073-v1.jpg",
    "images": ["/catalogue/components/touch-sensor-red-1073-v1.jpg", "/catalogue/components/touch-sensor-red-1073-v2.jpg", "/catalogue/components/touch-sensor-red-1073-v3.jpg"]
  },
  {
    "id": 1074,
    "name": "Touch sensor blue",
    "category": "Sensors",
    "price": 40,
    "description": "Touch sensor blue — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/touch-sensor-blue-1074-v1.jpg",
    "images": ["/catalogue/components/touch-sensor-blue-1074-v1.jpg", "/catalogue/components/touch-sensor-blue-1074-v2.jpg", "/catalogue/components/touch-sensor-blue-1074-v3.jpg"]
  },
  {
    "id": 1075,
    "name": "MPU6050 Gyro Sensor",
    "category": "Sensors",
    "price": 245,
    "description": "MPU6050 Gyro Sensor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/mpu6050-gyro-sensor-1075-v1.jpg",
    "images": ["/catalogue/components/mpu6050-gyro-sensor-1075-v1.jpg", "/catalogue/components/mpu6050-gyro-sensor-1075-v2.jpg", "/catalogue/components/mpu6050-gyro-sensor-1075-v3.jpg"]
  },
  {
    "id": 1076,
    "name": "Traffic light module",
    "category": "Other Electronic Components",
    "price": 60,
    "description": "Traffic light module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/traffic-light-module-1076-v1.jpg",
    "images": ["/catalogue/components/traffic-light-module-1076-v1.jpg", "/catalogue/components/traffic-light-module-1076-v2.jpg", "/catalogue/components/traffic-light-module-1076-v3.jpg"]
  },
  {
    "id": 1077,
    "name": "ESP32 Programming Board",
    "category": "Microcontrollers",
    "price": 550,
    "description": "ESP32 Programming Board — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/esp32-programming-board-1077-v1.jpg",
    "images": ["/catalogue/components/esp32-programming-board-1077-v1.jpg", "/catalogue/components/esp32-programming-board-1077-v2.jpg", "/catalogue/components/esp32-programming-board-1077-v3.jpg"]
  },
  {
    "id": 1078,
    "name": "Solar panel 6V 110*60mm",
    "category": "Power Supply",
    "price": null,
    "description": "Solar panel 6V 110*60mm — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/solar-panel-6v-110-60mm-1078-v1.jpg",
    "images": ["/catalogue/components/solar-panel-6v-110-60mm-1078-v1.jpg", "/catalogue/components/solar-panel-6v-110-60mm-1078-v2.jpg", "/catalogue/components/solar-panel-6v-110-60mm-1078-v3.jpg"]
  },
  {
    "id": 1079,
    "name": "laser diode 650nm",
    "category": "Sensors",
    "price": 45,
    "description": "laser diode 650nm — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/laser-diode-650nm-1079-v1.jpg",
    "images": ["/catalogue/components/laser-diode-650nm-1079-v1.jpg", "/catalogue/components/laser-diode-650nm-1079-v2.jpg", "/catalogue/components/laser-diode-650nm-1079-v3.jpg"]
  },
  {
    "id": 1080,
    "name": "27MHz 4CH RC Remote Control Board Two-Way RC Radio Transmitter and Receiver Board with Antenna",
    "category": "Communication Modules",
    "price": 225,
    "description": "27MHz 4CH RC Remote Control Board Two-Way RC Radio Transmitter and Receiver Board with Antenna — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/27mhz-4ch-rc-remote-control-board-two-way-rc-radio-transmitt-1080-v1.jpg",
    "images": ["/catalogue/components/27mhz-4ch-rc-remote-control-board-two-way-rc-radio-transmitt-1080-v1.jpg", "/catalogue/components/27mhz-4ch-rc-remote-control-board-two-way-rc-radio-transmitt-1080-v2.jpg", "/catalogue/components/27mhz-4ch-rc-remote-control-board-two-way-rc-radio-transmitt-1080-v3.jpg"]
  },
  {
    "id": 1081,
    "name": "MQ3 module",
    "category": "Sensors",
    "price": 160,
    "description": "MQ3 module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/mq3-module-1081-v1.jpg",
    "images": ["/catalogue/components/mq3-module-1081-v1.jpg", "/catalogue/components/mq3-module-1081-v2.jpg", "/catalogue/components/mq3-module-1081-v3.jpg"]
  },
  {
    "id": 1082,
    "name": "Turbidity sensor",
    "category": "Sensors",
    "price": 750,
    "description": "Turbidity sensor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/turbidity-sensor-1082-v1.jpg",
    "images": ["/catalogue/components/turbidity-sensor-1082-v1.jpg", "/catalogue/components/turbidity-sensor-1082-v2.jpg", "/catalogue/components/turbidity-sensor-1082-v3.jpg"]
  },
  {
    "id": 1083,
    "name": "arduino mega",
    "category": "Microcontrollers",
    "price": 1730,
    "description": "arduino mega — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/arduino-mega-1083-v1.jpg",
    "images": ["/catalogue/components/arduino-mega-1083-v1.jpg", "/catalogue/components/arduino-mega-1083-v2.jpg", "/catalogue/components/arduino-mega-1083-v3.jpg"]
  },
  {
    "id": 1084,
    "name": "ESP32 DEvKit Board type C 30 pin cp",
    "category": "Microcontrollers",
    "price": 2102550,
    "description": "ESP32 DEvKit Board type C 30 pin cp — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/esp32-devkit-board-type-c-30-pin-cp-1084-v1.jpg",
    "images": ["/catalogue/components/esp32-devkit-board-type-c-30-pin-cp-1084-v1.jpg", "/catalogue/components/esp32-devkit-board-type-c-30-pin-cp-1084-v2.jpg", "/catalogue/components/esp32-devkit-board-type-c-30-pin-cp-1084-v3.jpg"]
  },
  {
    "id": 1085,
    "name": "MAX30102 Heart Rate and Pule Sensor (Black)",
    "category": "Sensors",
    "price": 230,
    "description": "MAX30102 Heart Rate and Pule Sensor (Black) — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  ,
    "image": "/catalogue/components/max30102-heart-rate-pulse-sensor-1085-v1.jpg",
    "images": ["/catalogue/components/max30102-heart-rate-pulse-sensor-1085-v1.jpg", "/catalogue/components/max30102-heart-rate-pulse-sensor-1085-v2.jpg", "/catalogue/components/max30102-heart-rate-pulse-sensor-1085-v3.jpg"]
  },
  {
    "id": 1086,
    "name": "Water Level Sensor",
    "category": "Sensors",
    "price": 45,
    "description": "Water Level Sensor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/water-level-sensor-1086-v1.jpg",
    "images": ["/catalogue/components/water-level-sensor-1086-v1.jpg", "/catalogue/components/water-level-sensor-1086-v2.jpg", "/catalogue/components/water-level-sensor-1086-v3.jpg"]
  },
  {
    "id": 1087,
    "name": "MQ4",
    "category": "Sensors",
    "price": 175,
    "description": "MQ4 — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/mq4-1087-v1.jpg",
    "images": ["/catalogue/components/mq4-1087-v1.jpg", "/catalogue/components/mq4-1087-v2.jpg", "/catalogue/components/mq4-1087-v3.jpg"]
  },
  {
    "id": 1088,
    "name": "DC Motor (TOY Motor)",
    "category": "Motors and Wheels",
    "price": 30,
    "description": "DC Motor (TOY Motor) — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/dc-motor-toy-motor-1088-v1.jpg",
    "images": ["/catalogue/components/dc-motor-toy-motor-1088-v1.jpg", "/catalogue/components/dc-motor-toy-motor-1088-v2.jpg", "/catalogue/components/dc-motor-toy-motor-1088-v3.jpg"]
  },
  {
    "id": 1089,
    "name": "Breadboard 170 points",
    "category": "Buttons and Connectors",
    "price": 55,
    "description": "Breadboard 170 points — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/breadboard-170-points-1089-v1.jpg",
    "images": ["/catalogue/components/breadboard-170-points-1089-v1.jpg", "/catalogue/components/breadboard-170-points-1089-v2.jpg", "/catalogue/components/breadboard-170-points-1089-v3.jpg"]
  },
  {
    "id": 1090,
    "name": "CR2032 Coin Cell",
    "category": "Batteries, Holders and Chargers",
    "price": 16,
    "description": "CR2032 Coin Cell — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/cr2032-coin-cell-1090-v1.jpg",
    "images": ["/catalogue/components/cr2032-coin-cell-1090-v1.jpg", "/catalogue/components/cr2032-coin-cell-1090-v2.jpg", "/catalogue/components/cr2032-coin-cell-1090-v3.jpg"]
  },
  {
    "id": 1091,
    "name": "Tactile switch big size",
    "category": "Buttons and Connectors",
    "price": 15,
    "description": "Tactile switch big size — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/tactile-switch-big-size-1091-v1.jpg",
    "images": ["/catalogue/components/tactile-switch-big-size-1091-v1.jpg", "/catalogue/components/tactile-switch-big-size-1091-v2.jpg", "/catalogue/components/tactile-switch-big-size-1091-v3.jpg"]
  },
  {
    "id": 1092,
    "name": "JoyStick Module",
    "category": "Other Electronic Components",
    "price": 75,
    "description": "JoyStick Module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/joystick-module-1092-v1.jpg",
    "images": ["/catalogue/components/joystick-module-1092-v1.jpg", "/catalogue/components/joystick-module-1092-v2.jpg", "/catalogue/components/joystick-module-1092-v3.jpg"]
  },
  {
    "id": 1093,
    "name": "16*2 lCD Display with I2C",
    "category": "Displays",
    "price": 250,
    "description": "16*2 lCD Display with I2C — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/16-2-lcd-display-with-i2c-1093-v1.jpg",
    "images": ["/catalogue/components/16-2-lcd-display-with-i2c-1093-v1.jpg", "/catalogue/components/16-2-lcd-display-with-i2c-1093-v2.jpg", "/catalogue/components/16-2-lcd-display-with-i2c-1093-v3.jpg"]
  },
  {
    "id": 1094,
    "name": "1.96 inch OLED Display",
    "category": "LEDs",
    "price": 270,
    "description": "1.96 inch OLED Display — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/1-96-inch-oled-display-1094-v1.jpg",
    "images": ["/catalogue/components/1-96-inch-oled-display-1094-v1.jpg", "/catalogue/components/1-96-inch-oled-display-1094-v2.jpg", "/catalogue/components/1-96-inch-oled-display-1094-v3.jpg"]
  },
  {
    "id": 1095,
    "name": "Vibration Sensor module",
    "category": "Sensors",
    "price": 65,
    "description": "Vibration Sensor module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/vibration-sensor-module-1095-v1.jpg",
    "images": ["/catalogue/components/vibration-sensor-module-1095-v1.jpg", "/catalogue/components/vibration-sensor-module-1095-v2.jpg", "/catalogue/components/vibration-sensor-module-1095-v3.jpg"]
  },
  {
    "id": 1096,
    "name": "Adaptor 9V 1Amp",
    "category": "Power Supply",
    "price": 135,
    "description": "Adaptor 9V 1Amp — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/adaptor-9v-1amp-1096-v1.jpg",
    "images": ["/catalogue/components/adaptor-9v-1amp-1096-v1.jpg", "/catalogue/components/adaptor-9v-1amp-1096-v2.jpg", "/catalogue/components/adaptor-9v-1amp-1096-v3.jpg"]
  },
  {
    "id": 1097,
    "name": "Screw Driver Small (FourStroke) full set",
    "category": "Motors and Wheels",
    "price": 190,
    "description": "Screw Driver Small (FourStroke) full set — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/screw-driver-small-fourstroke-full-set-1097-v1.jpg",
    "images": ["/catalogue/components/screw-driver-small-fourstroke-full-set-1097-v1.jpg", "/catalogue/components/screw-driver-small-fourstroke-full-set-1097-v2.jpg", "/catalogue/components/screw-driver-small-fourstroke-full-set-1097-v3.jpg"]
  },
  {
    "id": 1098,
    "name": "Arduino UNO SMD",
    "category": "Microcontrollers",
    "price": 450,
    "description": "Arduino UNO SMD — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/arduino-uno-smd-1098-v1.jpg",
    "images": ["/catalogue/components/arduino-uno-smd-1098-v1.jpg", "/catalogue/components/arduino-uno-smd-1098-v2.jpg", "/catalogue/components/arduino-uno-smd-1098-v3.jpg"]
  },
  {
    "id": 1099,
    "name": "12v 2Amp Adaptor",
    "category": "Power Supply",
    "price": 155,
    "description": "12v 2Amp Adaptor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/12v-2amp-adaptor-1099-v1.jpg",
    "images": ["/catalogue/components/12v-2amp-adaptor-1099-v1.jpg", "/catalogue/components/12v-2amp-adaptor-1099-v2.jpg", "/catalogue/components/12v-2amp-adaptor-1099-v3.jpg"]
  },
  {
    "id": 1100,
    "name": "Type C programming cable",
    "category": "Other Electronic Components",
    "price": 100,
    "description": "Type C programming cable — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/type-c-programming-cable-1100-v1.jpg",
    "images": ["/catalogue/components/type-c-programming-cable-1100-v1.jpg", "/catalogue/components/type-c-programming-cable-1100-v2.jpg", "/catalogue/components/type-c-programming-cable-1100-v3.jpg"]
  },
  {
    "id": 1101,
    "name": "Soldering gun 30W witty fox",
    "category": "Other Electronic Components",
    "price": 300,
    "description": "Soldering gun 30W witty fox — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/soldering-gun-30w-witty-fox-1101-v1.jpg",
    "images": ["/catalogue/components/soldering-gun-30w-witty-fox-1101-v1.jpg", "/catalogue/components/soldering-gun-30w-witty-fox-1101-v2.jpg", "/catalogue/components/soldering-gun-30w-witty-fox-1101-v3.jpg"]
  },
  {
    "id": 1102,
    "name": "Small Tactile switch",
    "category": "Buttons and Connectors",
    "price": 10,
    "description": "Small Tactile switch — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/small-tactile-switch-1102-v1.jpg",
    "images": ["/catalogue/components/small-tactile-switch-1102-v1.jpg", "/catalogue/components/small-tactile-switch-1102-v2.jpg", "/catalogue/components/small-tactile-switch-1102-v3.jpg"]
  },
  {
    "id": 1103,
    "name": "1k potentiometer",
    "category": "Resistors",
    "price": 10,
    "description": "1k potentiometer — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/1k-potentiometer-1103-v1.jpg",
    "images": ["/catalogue/components/1k-potentiometer-1103-v1.jpg", "/catalogue/components/1k-potentiometer-1103-v2.jpg", "/catalogue/components/1k-potentiometer-1103-v3.jpg"]
  },
  {
    "id": 1104,
    "name": "DHT11 module",
    "category": "Other Electronic Components",
    "price": 95,
    "description": "DHT11 module — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/dht11-module-1104-v1.jpg",
    "images": ["/catalogue/components/dht11-module-1104-v1.jpg", "/catalogue/components/dht11-module-1104-v2.jpg", "/catalogue/components/dht11-module-1104-v3.jpg"]
  },
  {
    "id": 1105,
    "name": "Standalone wire Red",
    "category": "Jumper Wires",
    "price": null,
    "description": "Standalone wire Red — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/standalone-wire-red-1105-v1.jpg",
    "images": ["/catalogue/components/standalone-wire-red-1105-v1.jpg", "/catalogue/components/standalone-wire-red-1105-v2.jpg", "/catalogue/components/standalone-wire-red-1105-v3.jpg"]
  },
  {
    "id": 1106,
    "name": "Piezo sensor 35mm",
    "category": "Sensors",
    "price": 45,
    "description": "Piezo sensor 35mm — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/piezo-sensor-35mm-1106-v1.jpg",
    "images": ["/catalogue/components/piezo-sensor-35mm-1106-v1.jpg", "/catalogue/components/piezo-sensor-35mm-1106-v2.jpg", "/catalogue/components/piezo-sensor-35mm-1106-v3.jpg"]
  },
  {
    "id": 1107,
    "name": "9V 2Amp adaptor",
    "category": "Power Supply",
    "price": 160,
    "description": "9V 2Amp adaptor — sourced from the Black Orange Talent component price list.",
    "specifications": [],
    "availability": "In Stock"
  
  ,
    "image": "/catalogue/components/9v-2amp-adaptor-1107-v1.jpg",
    "images": ["/catalogue/components/9v-2amp-adaptor-1107-v1.jpg", "/catalogue/components/9v-2amp-adaptor-1107-v2.jpg", "/catalogue/components/9v-2amp-adaptor-1107-v3.jpg"]
  }
]
