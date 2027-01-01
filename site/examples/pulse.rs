/// A resting heart: about 5 litres a minute, 70 beats.
#[derive(Debug, Clone, Copy)]
struct Heart { rate: u32, stroke_ml: f64 }

impl Heart {
    fn output_l_per_min(&self) -> f64 {
        self.rate as f64 * self.stroke_ml / 1000.0
    }
}

fn main() {
    let heart = Heart { rate: 70, stroke_ml: 70.0 };
    println!("{:.1} L/min", heart.output_l_per_min()); // 4.9 L/min
}
