# RRSD: Relaxed Resampling Speculative Decoding

**Don't Waste Tokens: Relaxed Resampling Speculative Decoding (RRSD) for Autoregressive Image Generation**

Juhyung Ha, Yu Wang, Frangil M Ramirez, David J Crandall (Indiana University)

[Paper](https://arxiv.org/abs/2612.16102) · [Project page](https://juhha.github.io/rrsd/)

RRSD speeds up autoregressive image generation without training or an extra model. When a
drafted token is rejected, it resamples from the target model and, if a replacement is
similar enough in the visual codebook, keeps verifying the rest of the draft.

## Code

To be released.

## Citation

```bibtex
@misc{ha2026rrsd,
  title={Don't Waste Tokens: Relaxed Resampling Speculative Decoding (RRSD) for Autoregressive Image Generation},
  author={Juhyung Ha and Yu Wang and Frangil M Ramirez and David J Crandall},
  year={2026},
  eprint={2612.16102},
  archivePrefix={arXiv},
  primaryClass={cs.CV},
  url={https://arxiv.org/abs/2612.16102}
}
```
