# RPM V62.1 — transfert du moteur vidéo
Sources vérifiées en lecture seule :
- astreon-engine, v16-2-regards-dialogues, e247d960988bd861ea0b181fec7b06977f690fb1, astreon_core/interaction_v162.mjs : limites yeux/tête et séparation des appuis.
- astreon-engine, codex/astreon-3d-parallele, 42f533914a132ba532394366ac9bc0f85ddc1bce, character_3d/acting.py : EYE_LEAD=.14, courbe quintique, durée du regard de tête .52.
Adaptation 2D autonome : acting-bridge.mjs. Le lacet 3D est représenté par une inclinaison modeste dans le sprite de profil, pas une rotation de maillage. Le cou reste le pivot et le buste n'est pas tourné. Pas d'intégration GLB ni de revendication de contact 3D. Les mains, les appuis et les notes conservent leurs mécanismes RPM. Les branches vidéo ne sont pas modifiées.
