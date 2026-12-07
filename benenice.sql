-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 06, 2026 at 08:18 AM
-- Server version: 10.11.16-MariaDB
-- PHP Version: 8.3.36

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `benenice`
--

-- --------------------------------------------------------

--
-- Table structure for table `login`
--

CREATE TABLE `login` (
  `account_no` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('customer','admin') NOT NULL DEFAULT 'customer',
  `email_verified_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `login`
--

INSERT INTO `login` (`account_no`, `user_id`, `email`, `password_hash`, `role`, `email_verified_at`) VALUES
(1, 1, 'haroldgorospe100@gmail.com', '$2y$10$3xioCTz1r8RCo/rfuRVZbeUuSPNYcU9FCn2HSqwTyPxgjKB6.YJsu', 'customer', '2026-12-01 23:47:20'),
(16, 16, 'admin1@benenice.local', '$2y$10$4zuOGwgsGw4.VxZrdMOBdeHOlDhKAt3dSPbtIM7tjrWY8HgVxUW6O', 'admin', '2026-12-04 23:51:14'),
(17, 17, 'admin2@benenice.local', '$2y$10$4v7QXZm1DDo25WRN3qHjbOLDNC6wJTDmeT/UmQmWLgXCDTpM6Xysu', 'admin', '2026-12-04 23:51:14'),
(18, 18, 'admin3@benenice.local', '$2y$10$wxIo/pM96rNqAgoqG.SKS.VnJUVCVHWBxQzfs1Ezv/I.Tol/5g7/.', 'admin', '2026-12-04 23:51:14'),
(19, 19, 'admin4@benenice.local', '$2y$10$C1JetAVD3D3yPFfaYVctae0ipd3SBxDu7g5xm7qhTlQ6FqX.VpMV2', 'admin', '2026-12-04 23:51:14'),
(20, 20, 'admin5@benenice.local', '$2y$10$NqAFwMROY/xIpKPEjKBrwOsBaGDMh1piqvi7WVeJRMPwqcQc/TX.K', 'admin', '2026-12-04 23:51:14'),
(21, 21, 'codewithrold@gmail.com', '$2y$10$gOrb/IjpV8y88IS2xs2m3ew3H54swwxdAjSch3ab.qng/ewYEUHf.', 'customer', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `user_info`
--

CREATE TABLE `user_info` (
  `user_id` int(11) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `birthday` date NOT NULL,
  `address` varchar(255) NOT NULL,
  `contact_number` varchar(20) NOT NULL,
  `order_preference` varchar(50) DEFAULT 'Delivery',
  `delivery_notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_info`
--

INSERT INTO `user_info` (`user_id`, `full_name`, `birthday`, `address`, `contact_number`, `order_preference`, `delivery_notes`, `created_at`) VALUES
(1, 'Harold Gorospe', '2004-01-01', '521 Victor Magtangol St.  Tondo, Manila', '09945067784', 'Pickup', 'Tondo', '2026-12-01 23:47:20'),
(16, 'Admin 1', '2000-01-01', 'Benenice HQ, Manila', '09170000001', 'Pickup', 'Built-in Admin 1', '2026-12-04 23:42:18'),
(17, 'Admin 2', '2000-01-02', 'Benenice HQ, Manila', '09170000002', 'Pickup', 'Built-in Admin 2', '2026-12-04 23:42:18'),
(18, 'Admin 3', '2000-01-03', 'Benenice HQ, Manila', '09170000003', 'Pickup', 'Built-in Admin 3', '2026-12-04 23:42:18'),
(19, 'Admin 4', '2000-01-04', 'Benenice HQ, Manila', '09170000004', 'Pickup', 'Built-in Admin 4', '2026-12-04 23:42:18'),
(20, 'Admin 5', '2000-01-05', 'Benenice HQ, Manila', '09170000005', 'Pickup', 'Built-in Admin 5', '2026-12-04 23:42:18'),
(21, 'Herald Gorospe', '2009-02-17', '123 Chacon St. Tondo, Manila', '09945067784', 'Delivery', 'Tondo Church', '2026-12-06 06:10:36');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `login`
--
ALTER TABLE `login`
  ADD PRIMARY KEY (`account_no`),
  ADD UNIQUE KEY `user_id` (`user_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `user_info`
--
ALTER TABLE `user_info`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `login`
--
ALTER TABLE `login`
  MODIFY `account_no` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `user_info`
--
ALTER TABLE `user_info`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `login`
--
ALTER TABLE `login`
  ADD CONSTRAINT `fk_login_user` FOREIGN KEY (`user_id`) REFERENCES `user_info` (`user_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
