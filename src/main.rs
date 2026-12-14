use std::io::{self, Write};

fn baca_jawaban() -> Option<i32> {
    loop {
        let mut input = String::new();
        io::stdout().flush().expect("Gagal menampilkan prompt");
        let jumlah_byte = io::stdin()
            .read_line(&mut input)
            .expect("Gagal membaca input");

        if jumlah_byte == 0 {
            return None;
        }

        match input.trim().parse::<i32>() {
            Ok(jawaban) => return Some(jawaban),
            Err(_) => println!("Masukkan angka, ya."),
        }
    }
}

fn main() {
    let soal: [(i32, &str, i32, i32); 5] = [
        (7, "+", 5, 12),
        (14, "-", 6, 8),
        (4, "x", 3, 12),
        (18, "+", 9, 27),
        (30, "-", 7, 23),
    ];

    let mut skor = 0;

    println!("=== Kuis Matematika ===");
    println!("Jawab 5 soal berikut dengan angka.\n");

    for (nomor, (angka1, operasi, angka2, jawaban_benar)) in soal.iter().enumerate() {
        print!("Soal {}: {} {} {} = ", nomor + 1, angka1, operasi, angka2);

        let jawaban = match baca_jawaban() {
            Some(jawaban) => jawaban,
            None => {
                println!("\nInput dihentikan.");
                break;
            }
        };

        if jawaban == *jawaban_benar {
            println!("Benar!\n");
            skor += 1;
        } else {
            println!("Belum tepat. Jawabannya {}.\n", jawaban_benar);
        }
    }

    println!("Skor akhir: {skor}/{}", soal.len());
}
