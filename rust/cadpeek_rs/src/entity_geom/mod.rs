//! Single-source-of-truth leaf entity geometry extraction layer (`entity_geom`).
//!
//! Eliminates parallel `match EntityType::*` decoding across `geometry_core`,
//! `dimensions_scale`, `scene_ir`, `rich_ir`, and `domains/*`.

pub(crate) mod dimension;
