export interface Product {
  id: string;
  name: string;
  image: string;
  spec: string;
  price: number;
  category: "Board" | "Sensor" | "Actuator" | "Accessory";
}

export const PRODUCTS: Product[] = [
  { id: "ard-uno", name: "Arduino Uno R3", image: "/images/arduinounor3.jpg", spec: "ATmega328P / 16MHz", price: 24.99, category: "Board" },
  { id: "rpi-4", name: "Raspberry Pi 4", image: "/images/raspberrypi4.jpg", spec: "Quad Cortex-A72 / 4GB RAM", price: 55.00, category: "Board" },
  { id: "rpi-zero", name: "Raspberry Pi Zero W", image: "/images/raspberrypizerow.jpg", spec: "1GHz Single-core / WiFi", price: 15.00, category: "Board" },
  { id: "esp-32", name: "ESP32 Dev Module", image: "/images/esp32devmodule.jpg", spec: "Dual-Core / WiFi + BLE", price: 9.99, category: "Board" },
  { id: "esp-8266", name: "ESP8266 NodeMCU", image: "/images/esp8266nodemcu.jpg", spec: "Tensilica L106 / WiFi", price: 6.99, category: "Board" },
  { id: "l298n", name: "L298N Motor Driver", image: "/images/l298nmotordriver.jpg", spec: "Dual H-Bridge / 2A", price: 7.50, category: "Accessory" },
  { id: "dht11", name: "DHT11 Sensor", image: "/images/dht11.jpg", spec: "Temp & Humidity / Digital", price: 3.50, category: "Sensor" },
  { id: "hcsr04", name: "HC-SR04 Ultrasonic", image: "/images/hcsr04.jpg", spec: "2cm - 400cm Range", price: 4.25, category: "Sensor" },
  { id: "pir", name: "PIR Motion Sensor", image: "/images/pirmotion.jpg", spec: "Infrared / 7m Range", price: 5.00, category: "Sensor" },
  { id: "cam-v2", name: "Camera Module V2 Pi", image: "/images/cameramodulev2pi.jpg", spec: "8MP / 1080p30", price: 29.99, category: "Sensor" },
  { id: "dc-gear", name: "DC Gear Motor", image: "/images/dcgearmotor.jpg", spec: "3V-6V / High Torque", price: 4.50, category: "Actuator" },
  { id: "nema-17", name: "Nema 17 Stepper", image: "/images/nema17stepper.jpg", spec: "1.8 deg / 42 N.cm", price: 14.99, category: "Actuator" },
  { id: "sg90", name: "Servo SG90", image: "/images/servosg90.jpg", spec: "Micro / 9g / 180 deg", price: 3.99, category: "Actuator" },
  { id: "bb-mini", name: "Breadboard Mini", image: "/images/breadboardmini.jpg", spec: "170 Tie-Points", price: 2.50, category: "Accessory" },
  { id: "jumper-40", name: "M/M 40 Jumper Wires", image: "/images/maletomale40jumperwires.jpg", spec: "20cm / 40 Pins", price: 3.00, category: "Accessory" },
];
