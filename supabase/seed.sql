-- Certification levels and NREMT domains (weights from nremt.org, viewed 2026-12-11).
insert into public.certifications (id, name, issuer, rank, sort_order) values
  ('EMR','Emergency Medical Responder','NREMT',1,1),
  ('EMT','Emergency Medical Technician','NREMT',2,2),
  ('AEMT','Advanced EMT','NREMT',3,3),
  ('PARAMEDIC','Paramedic','NREMT',4,4),
  ('CCP-C','Critical Care Paramedic','IBSC',5,5),
  ('FP-C','Flight Paramedic','IBSC',5,6),
  ('TP-C','Tactical Paramedic','IBSC',5,7),
  ('CP-C','Community Paramedic','IBSC',5,8),
  ('WP-C','Wilderness Paramedic','IBSC',5,9),
  ('TR-C','Tactical Responder','IBSC',2,10),
  ('DICO-C','Designated Infection Control Officer','IBSC',2,11);

insert into public.domains (cert_id, name, weight_min, weight_max, sort_order) values
  ('EMR','Scene Size-Up and Safety',19,23,1),('EMR','Primary Assessment',37,41,2),
  ('EMR','Secondary Assessment',4,8,3),('EMR','Patient Treatment and Transport',20,24,4),('EMR','Operations',10,14,5),
  ('EMT','Scene Size-Up and Safety',15,19,1),('EMT','Primary Assessment',39,43,2),
  ('EMT','Secondary Assessment',5,9,3),('EMT','Patient Treatment and Transport',20,24,4),('EMT','Operations',10,14,5),
  ('AEMT','Airway, Respiration and Ventilation',9,13,1),('AEMT','Cardiology and Resuscitation',11,15,2),
  ('AEMT','Trauma',7,11,3),('AEMT','Medical/OB/GYN',25,29,4),('AEMT','EMS Operations',6,10,5),('AEMT','Clinical Judgment',31,35,6),
  ('PARAMEDIC','Airway, Respiration and Ventilation',8,12,1),('PARAMEDIC','Cardiology and Resuscitation',10,14,2),
  ('PARAMEDIC','Trauma',6,10,3),('PARAMEDIC','Medical/OB/GYN',24,28,4),('PARAMEDIC','EMS Operations',8,12,5),('PARAMEDIC','Clinical Judgment',34,38,6);
